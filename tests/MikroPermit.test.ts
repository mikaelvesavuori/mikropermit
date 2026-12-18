import { describe, expect, test } from 'vitest';

import { MikroPermit } from '../src/entities/MikroPermit.js';

const permissions = [
  'system.entity.action0',
  'system.entity.action1',
  'system.entity.action2',
  'system.entity.action3',
  'system.entity.action4',
  'system.entity.action5',
  'system.entity.action6',
  'system.entity.action7',
  'system.entity.action8',
  'system.entity.action9'
];

describe('Initialization', () => {
  test('It should create an instance of MikroPermit', () => {
    const expected = true;
    const permit = new MikroPermit();

    const isInstance = permit instanceof MikroPermit;

    expect(isInstance).toBe(expected);
  });

  test('It should set permissions during initialization', () => {
    const expected = permissions;
    const permit = new MikroPermit(permissions);

    const result = permit.has();
    expect(result).toEqual(expected);
  });

  test('It should set permissions after initialization', () => {
    const expected = permissions;
    const permit = new MikroPermit();

    permit.setPermissions(permissions);
    const result = permit.has();
    expect(result).toEqual(expected);
  });
});

describe('Encapsulation', () => {
  test('It should not be affected by mutations of the array passed to the constructor', () => {
    const input = ['system.entity.action0'];
    const permit = new MikroPermit(input);

    input.push('system.entity.action1');

    expect(permit.has()).toEqual(['system.entity.action0']);
    expect(permit.can('system.entity.action1')).toBe(false);
  });

  test('It should not be affected by mutations of the array passed to setPermissions', () => {
    const input = ['system.entity.action0'];
    const permit = new MikroPermit();
    permit.setPermissions(input);

    input.push('system.entity.action1');

    expect(permit.has()).toEqual(['system.entity.action0']);
    expect(permit.can('system.entity.action1')).toBe(false);
  });

  test('Mutating the array returned by has() should not grant permissions', () => {
    const permit = new MikroPermit(permissions);

    const leaked = permit.has();
    leaked.push('system.entity.action999');

    expect(permit.can('system.entity.action999')).toBe(false);
  });

  test('Mutating the permissions getter result should not grant permissions', () => {
    const permit = new MikroPermit(permissions);

    const leaked = permit.permissions;
    leaked.push('system.entity.action999');

    expect(permit.can('system.entity.action999')).toBe(false);
  });

  test('It should deduplicate permissions', () => {
    const permit = new MikroPermit(['a', 'a', 'b']);

    expect(permit.has()).toEqual(['a', 'b']);
  });
});

describe('Check single permissions', () => {
  test('It should return true for a permission that the instance has', () => {
    const expected = true;
    const permit = new MikroPermit(permissions);

    const result = permit.can(permissions[0]);
    expect(result).toBe(expected);
  });

  test('It should return false for a permission that the instance does not have', () => {
    const expected = false;
    const permit = new MikroPermit(permissions);

    const result = permit.can('something-else');
    expect(result).toBe(expected);
  });
});

describe('Check multiple permissions', () => {
  test('It should return true for multiple permissions that the instance has', () => {
    const expected = true;
    const permit = new MikroPermit(permissions);

    const result = permit.can([permissions[0], permissions[6]]);
    expect(result).toBe(expected);
  });

  test('It should return true for an empty set of permissions', () => {
    const permit = new MikroPermit(permissions);

    expect(permit.can([])).toBe(true);
  });

  test('It should return false for multiple permissions that the instance does not have', () => {
    const expected = false;
    const permit = new MikroPermit(permissions);

    const result = permit.can(['something', 'something-else']);
    expect(result).toBe(expected);
  });

  test('It should return false for a partially matching set of permissions', () => {
    const expected = false;
    const permit = new MikroPermit(permissions);

    const result = permit.can([permissions[0], 'something-else']);
    expect(result).toBe(expected);
  });
});
