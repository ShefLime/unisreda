import { materialContent, materialTranslations } from '@/entities/material';
import { useState } from 'react';

import { readText } from '@/shared/lib/data';
import { downloadFile } from '@/shared/lib/files';
import { useLanguageOptions, useLocale } from '@/shared/project';
import {
  Badge,
  Button,
  Card,
  ContentSection,
  LearningContent,
  Link,
  PersonIdentity,
  EmptyState,
  Row,
  LanguagePicker,
  Stack,
  Text,
} from '@/shared/ui';
import type { IPortalContext } from './types';
import s from './styles.module.css';

export const MaterialView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const languageOptions = useLanguageOptions();
  const row = ctx.data.material.rows.find(
    (row) =>
      row.id === ctx.itemId &&
      (ctx.role === 'teacher' || (row.published && row.studentAllowed !== false)),
  );
  const [language, setLanguage] = useState('original');
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const content = materialContent(row, language);
  const translations = materialTranslations(row).filter(
    (item) => item.status === 'approved' && item.body && item.language !== row.language,
  );
  const course = ctx.data.course.rows.find((item) => item.id === row.courseId);
  const sources = [
    ...new Set(
      (content.match(/https?:\/\/[^\s]+/gu) ?? []).map((value) => value.replace(/[),.;]+$/u, '')),
    ),
  ];
  const prose = sources.reduce((value, source) => value.replaceAll(source, ''), content);
  return (
    <Stack>
      <Row>
        <Row>
          <Badge>
            {t('version')} {row.version}
          </Badge>
          <LanguagePicker
            label={t('language')}
            value={language}
            onChange={setLanguage}
            options={[
              { ...languageOptions([row.language])[0], value: 'original', label: t('original') },
              ...languageOptions(translations.map((item) => item.language)),
            ]}
          />
        </Row>
      </Row>

      <Card className={s.readingSurface}>
        <LearningContent value={prose} />
      </Card>
      {row.fileData && (
        <Button tone="secondary" onClick={() => downloadFile(row.fileData, row.fileName)}>
          {t('download')}: {row.fileName}
        </Button>
      )}
      <Card className={s.readingSurface}>
        <ContentSection title={t('aboutMaterial')}>
          <PersonIdentity
            name={course ? readText(course.teacher, locale) : t('notSpecified')}
            detail={t('teacher')}
          />
          <ContentSection title={t('source')} level={3}>
            {sources.length ? (
              sources.map((source) => (
                <Link key={source} href={source}>
                  {source}
                </Link>
              ))
            ) : (
              <Text tone="muted">{t('sourceNotProvided')}</Text>
            )}
          </ContentSection>
          {ctx.role === 'teacher' && (
            <Text size="sm" tone="muted">
              {t('aiAccess')}: {row.aiAllowed ? t('approved') : t('missing')}
            </Text>
          )}
        </ContentSection>
      </Card>
    </Stack>
  );
};
