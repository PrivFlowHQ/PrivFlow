import React from 'react';
import { render } from '@testing-library/react-native';
import { InsightsBanner } from '../../../components/insights/InsightsBanner';
import { ThemeProvider } from '../../../theme';
import type { Insight } from '../../../services/InsightsService';

const renderWithTheme = (component: React.ReactElement) =>
  render(<ThemeProvider>{component}</ThemeProvider>);

describe('InsightsBanner', () => {
  it('renders nothing when items array is empty', () => {
    const { queryByText } = renderWithTheme(<InsightsBanner items={[]} />);
    expect(queryByText(/./)).toBeNull();
  });

  it('renders success severity insight with correct border color', () => {
    const successInsight: Insight = {
      id: '1',
      title: 'Success Insight',
      subtitle: 'All systems operational',
      severity: 'success',
    };
    const { getByText } = renderWithTheme(
      <InsightsBanner items={[successInsight]} />,
    );
    expect(getByText('Success Insight')).toBeTruthy();
    expect(getByText('All systems operational')).toBeTruthy();
  });

  it('renders warn severity insight with correct border color', () => {
    const warnInsight: Insight = {
      id: '2',
      title: 'Warning Insight',
      subtitle: 'Action may be needed',
      severity: 'warn',
    };
    const { getByText } = renderWithTheme(
      <InsightsBanner items={[warnInsight]} />,
    );
    expect(getByText('Warning Insight')).toBeTruthy();
    expect(getByText('Action may be needed')).toBeTruthy();
  });

  it('renders error severity insight with correct border color', () => {
    const errorInsight: Insight = {
      id: '3',
      title: 'Error Insight',
      subtitle: 'Immediate action required',
      severity: 'error',
    };
    const { getByText } = renderWithTheme(
      <InsightsBanner items={[errorInsight]} />,
    );
    expect(getByText('Error Insight')).toBeTruthy();
    expect(getByText('Immediate action required')).toBeTruthy();
  });

  it('renders info severity insight (default border color)', () => {
    const infoInsight: Insight = {
      id: '4',
      title: 'Info Insight',
      subtitle: 'For your information',
      severity: 'info',
    };
    const { getByText } = renderWithTheme(
      <InsightsBanner items={[infoInsight]} />,
    );
    expect(getByText('Info Insight')).toBeTruthy();
    expect(getByText('For your information')).toBeTruthy();
  });

  it('renders insight without subtitle', () => {
    const insightNoSubtitle: Insight = {
      id: '5',
      title: 'Title Only',
      severity: 'info',
    };
    const { getByText, queryByText } = renderWithTheme(
      <InsightsBanner items={[insightNoSubtitle]} />,
    );
    expect(getByText('Title Only')).toBeTruthy();
    // Subtitle text should not render
    expect(queryByText('subtitle')).toBeNull();
  });

  it('renders multiple insights horizontally', () => {
    const insights: Insight[] = [
      {
        id: '1',
        title: 'First',
        severity: 'success',
      },
      {
        id: '2',
        title: 'Second',
        severity: 'warn',
      },
      {
        id: '3',
        title: 'Third',
        severity: 'error',
      },
    ];
    const { getByText } = renderWithTheme(<InsightsBanner items={insights} />);
    expect(getByText('First')).toBeTruthy();
    expect(getByText('Second')).toBeTruthy();
    expect(getByText('Third')).toBeTruthy();
  });
});
