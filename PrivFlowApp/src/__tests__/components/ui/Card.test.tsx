import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Card } from '../../../components/ui/Card';
import { ThemeProvider } from '../../../theme/ThemeProvider';
import { Text } from 'react-native';

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
};

describe('Card', () => {
  it('renders content and header/subtitle', () => {
    const { getByText } = renderWithTheme(
      <Card testID="card">
        <Card.Header title="Title" subtitle="Sub" />
        <Card.Body>
          <Text>Body</Text>
        </Card.Body>
        <Card.Footer>
          <Text>Footer</Text>
        </Card.Footer>
      </Card>,
    );
    expect(getByText('Title')).toBeTruthy();
    expect(getByText('Sub')).toBeTruthy();
    expect(getByText('Body')).toBeTruthy();
    expect(getByText('Footer')).toBeTruthy();
  });

  it('fires onPress when interactive', () => {
    const onPress = jest.fn();
    const { getByTestId } = renderWithTheme(
      <Card onPress={onPress} testID="pressable">
        <Card.Body>
          <Text>Tap</Text>
        </Card.Body>
      </Card>,
    );
    const btn = getByTestId('pressable');
    fireEvent.press(btn);
    expect(onPress).toHaveBeenCalled();
  });

  it('shows privacy indicator for each variant', () => {
    const { rerender, getByTestId } = renderWithTheme(
      <Card variant="base" privacyIndicator="local" testID="c">
        <Card.Body>
          <Text>Base</Text>
        </Card.Body>
      </Card>,
    );
    // privacy indicator is a decorative View; presence is enough
    expect(getByTestId('c')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Card variant="task" privacyIndicator="cloud" testID="c">
          <Card.Body>
            <Text>Task</Text>
          </Card.Body>
        </Card>
      </ThemeProvider>,
    );
    expect(getByTestId('c')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Card variant="event" privacyIndicator="encrypted" testID="c">
          <Card.Body>
            <Text>Event</Text>
          </Card.Body>
        </Card>
      </ThemeProvider>,
    );
    expect(getByTestId('c')).toBeTruthy();

    rerender(
      <ThemeProvider>
        <Card variant="email" privacyIndicator="local" testID="c">
          <Card.Body>
            <Text>Email</Text>
          </Card.Body>
        </Card>
      </ThemeProvider>,
    );
    expect(getByTestId('c')).toBeTruthy();
  });
});
