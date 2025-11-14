/* eslint-disable prettier/prettier */
import debounce from '../../utils/debounce';

jest.useFakeTimers();

describe('debounce utility', () => {
  it('calls function only once after rapid invocations', () => {
    const fn = jest.fn();
    const d = debounce(fn, 100);

    d('a');
    d('b');
    d('c');

    // Not yet called
    expect(fn).not.toHaveBeenCalled();

    // Advance less than wait
    jest.advanceTimersByTime(90);
    expect(fn).not.toHaveBeenCalled();

    // Advance past wait triggers single call with last args
    jest.advanceTimersByTime(20);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenLastCalledWith('c');
  });

  it('flush() invokes pending call immediately with last args', () => {
    const fn = jest.fn();
    const d = debounce(fn, 1000);

    d('x');
    d('y');

  // Flush pending
  (d as any).flush();

    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenLastCalledWith('y');
  });

  it('flush() with no pending timer does nothing', () => {
    const fn = jest.fn();
    const d = debounce(fn, 50);
    // No calls scheduled
    (d as any).flush();
    expect(fn).not.toHaveBeenCalled();
  });
});
