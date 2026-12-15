import { UMB_AUTH_CONTEXT } from '@umbraco-cms/backoffice/auth'

/**
 * AuthenticationHelper - Centralized authenticated request utility for uMediaOps components.
 *
 * Umbraco 19 authenticates the backoffice with an httpOnly cookie instead of client-side
 * OAuth tokens, so requests are sent with `credentials: 'include'` and no Authorization header.
 * The auth context is only used to extend the session (keepAlive) and to check the session state
 * when a request returns 401.
 */
export class AuthenticationHelper {
  constructor(host) {
    this.host = host
    this.authContext = null
    this.initializationPromise = null
  }

  /**
   * Initialize the helper by consuming UMB_AUTH_CONTEXT.
   * Requests work without the context (the cookie is enough), so a missing context is not fatal.
   */
  async initialize() {
    if (this.initializationPromise) {
      return this.initializationPromise
    }

    this.initializationPromise = (async () => {
      if (!this.host) {
        throw new Error('Host element is required for authentication')
      }

      this.authContext = await new Promise((resolve) => {
        let resolved = false
        const timeout = setTimeout(() => {
          if (!resolved) {
            resolved = true
            resolve(null)
          }
        }, 10000)

        this.host.consumeContext(UMB_AUTH_CONTEXT, (context) => {
          if (!resolved && context) {
            resolved = true
            clearTimeout(timeout)
            resolve(context)
          }
        })
      })
    })()

    return this.initializationPromise
  }

  /**
   * Extend the backoffice session, if the auth context supports it.
   * @returns {Promise<boolean>} true when the session is still authorized
   */
  async refreshSession() {
    if (!this.authContext) {
      return false
    }

    try {
      // keepAlive() resolves to true when the server renewed the session
      if (typeof this.authContext.keepAlive === 'function') {
        return (await this.authContext.keepAlive()) === true
      }
      if (typeof this.authContext.getIsAuthorized === 'function') {
        return !!this.authContext.getIsAuthorized()
      }
      return true
    } catch (e) {
      return false
    }
  }

  /**
   * Send a request authenticated by the backoffice cookie.
   * On a 401 the session is refreshed once and the request is retried.
   */
  async makeAuthenticatedRequest(url, options = {}) {
    const send = () =>
      fetch(url, {
        ...options,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

    try {
      const response = await send()

      if (response.status !== 401) {
        return response
      }

      if (!(await this.refreshSession())) {
        throw new Error(
          'Authentication failed. Please ensure you are logged into the Umbraco backoffice.',
        )
      }

      const retryResponse = await send()
      if (retryResponse.status === 401) {
        throw new Error(
          'Authentication failed after session refresh. Please ensure you are logged into the Umbraco backoffice.',
        )
      }
      return retryResponse
    } catch (error) {
      if (error.message.startsWith('Authentication failed')) {
        throw error
      }
      throw new Error(`Authentication request failed: ${error.message}`)
    }
  }

  /**
   * Release references (called on component destruction)
   */
  destroy() {
    this.authContext = null
    this.initializationPromise = null
  }
}
