import React from 'react';
import { StyleSheet } from 'react-native';
import { List, RadioButton } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { colors } from '../../theme';

interface LanguagePickerProps {
  language: 'es' | 'en';
  onLanguageChange: (lang: 'es' | 'en') => void;
}

export const LanguagePicker: React.FC<LanguagePickerProps> = ({
  language,
  onLanguageChange,
}) => {
  const { t } = useTranslation();

  return (
    <RadioButton.Group
      onValueChange={value => onLanguageChange(value as 'es' | 'en')}
      value={language}
    >
      <List.Item
        title={t('settings.spanish')}
        description="Espa\u00f1ol"
        left={props => <List.Icon {...props} icon="translate" />}
        right={() => (
          <RadioButton value="es" color={colors.primary} />
        )}
        onPress={() => onLanguageChange('es')}
      />
      <List.Item
        title={t('settings.english')}
        description="English"
        left={props => <List.Icon {...props} icon="translate" />}
        right={() => (
          <RadioButton value="en" color={colors.primary} />
        )}
        onPress={() => onLanguageChange('en')}
      />
    </RadioButton.Group>
  );
};
