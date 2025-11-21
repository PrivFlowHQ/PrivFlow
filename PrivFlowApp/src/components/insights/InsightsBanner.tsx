import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import type { Insight } from '../../services/InsightsService';
import { useTheme } from '../../theme';

type Props = {
  items: Insight[];
};

export const InsightsBanner: React.FC<Props> = ({ items }) => {
  const { theme } = useTheme();
  if (!items.length) return null;

  return (
    <View style={[styles.container, { borderColor: theme.colors.border }]}>
      <FlatList
        data={items}
        horizontal
        keyExtractor={i => i.id}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View
            style={[
              styles.chip,
              {
                backgroundColor: theme.colors.surfaceSecondary,
                borderColor:
                  item.severity === 'success'
                    ? theme.colors.success
                    : item.severity === 'warn'
                      ? theme.colors.warning
                      : item.severity === 'error'
                        ? theme.colors.error
                        : theme.colors.border,
              },
            ]}
          >
            <Text style={[styles.title, { color: theme.colors.text }]}>
              {item.title}
            </Text>
            {item.subtitle ? (
              <Text
                style={[styles.subtitle, { color: theme.colors.textSecondary }]}
              >
                {item.subtitle}
              </Text>
            ) : null}
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    marginHorizontal: 8,
    minWidth: 140,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
});

export default InsightsBanner;
