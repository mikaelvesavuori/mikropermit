/**
 * @description MikroPermit is an extremely lightweight
 * way of checking if an entity has a permission.
 *
 * The checking is done purely as positive string-matching
 * from a set of strings, so you'll need to provide MikroPermit
 * with a set of permission strings before you start checking.
 *
 * @example
 *  const permissions = ['user.profile.get', 'settings.subscription.update'];
 *
 *  const permit = new MikroPermit(permissions);
 *
 *  permit.can('user.profile.get'); // true, single permission
 *  permit.can(['user.profile.get', 'settings.subscription.update']); // true, multiple permissions
 *  permit.can('user.profile.update'); // false
 *  permit.can(['user.profile.get', 'user.profile.update']); // false, partial match means failure
 */
export class MikroPermit {
  #permissions: Set<string>;

  constructor(permissions?: string[]) {
    this.#permissions = new Set(permissions);
  }

  /**
   * @description The allowed permissions.
   * Returns a copy, so mutating the result does not grant permissions.
   */
  public get permissions(): string[] {
    return [...this.#permissions];
  }

  /**
   * @description Set the allowed permissions.
   * The provided array is copied, so later mutations of it have no effect.
   */
  public setPermissions(permissions: string[]): void {
    this.#permissions = new Set(permissions);
  }

  /**
   * @description Is the provided permission allowed?
   * Passing an array requires every listed permission to be allowed
   * (an empty array evaluates to true).
   */
  public can(permissions: string | string[]): boolean {
    if (typeof permissions === 'string') {
      return this.#permissions.has(permissions);
    }

    return permissions.every((permission) => this.#permissions.has(permission));
  }

  /**
   * @description Return all permissions.
   * Returns a copy, so mutating the result does not grant permissions.
   */
  public has(): string[] {
    return [...this.#permissions];
  }
}
