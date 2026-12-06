import { PersonIdentity } from '@/shared/ui';
import { CollectionPanel } from '@/shared/ui';
import { useState } from 'react';
import { RoomConversation, RoomTile, roomTitle, useRoomPresence } from '@/entities/room';
import { readText } from '@/shared/lib/data';
import { useLocale } from '@/shared/project';
import {
  Badge,
  EmptyState,
  Grid,
  Icon,
  Link,
  Row,
  Select,
  Stack,
  Text,
  Toolbar,
} from '@/shared/ui';
import { routePath } from './route';
import type { IPortalContext } from './types';
const roomLanguages = ['RU', 'EN', 'FR'];

export const RoomCatalog = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const [language, setLanguage] = useState('all');
  const rows = ctx.data.room.rows.filter(
    (row) =>
      (!ctx.courseId || row.courseId === ctx.courseId) &&
      (language === 'all' || language === row.language),
  );
  const memberIds = new Set(rows.flatMap((room) => room.members));
  const members = ctx.data.participant.rows.filter((person) => memberIds.has(person.id));
  const regions = new Set(members.map((person) => readText(person.region, locale)));
  const overview = t('roomOverviewCounts')
    .replace('{rooms}', String(rows.length))
    .replace('{members}', String(memberIds.size))
    .replace('{regions}', String(regions.size));
  return (
    <CollectionPanel
      label={t('rooms')}
      header={
        <Stack>
          <Toolbar
            filters={
              <>
                {ctx.filter}
                <Select
                  label={t('language')}
                  value={language}
                  onChange={setLanguage}
                  options={[
                    { value: 'all', label: t('all') },
                    ...roomLanguages.map((value) => ({ value, label: value })),
                  ]}
                />
              </>
            }
          />
        </Stack>
      }
    >
      <Stack>
        <Grid columns={2}>
          {rows.map((row) => (
            <RoomTile
              key={row.id}
              item={row}
              messagesInHeader={ctx.role === 'student'}
              currentUserId={ctx.identity.userId}
              onOpen={() => ctx.go('room', row.id, row.courseId)}
              openLabel={`${t(ctx.role === 'teacher' ? 'observe' : 'openRoom')}: ${roomTitle(row, locale)} · ${row.language}`}
            >
              {ctx.role === 'teacher' && (
                <Row>
                  {[
                    ...new Set(
                      members
                        .filter((person) => row.members.includes(person.id))
                        .map((person) => readText(person.region, locale)),
                    ),
                  ].map((region) => (
                    <Badge key={region} icon="globe">
                      {region}
                    </Badge>
                  ))}
                </Row>
              )}
            </RoomTile>
          ))}
        </Grid>
        {ctx.role === 'teacher' && (
          <Text size="sm" tone="muted">
            {overview}
          </Text>
        )}
      </Stack>
    </CollectionPanel>
  );
};
export const RoomView = ({ ctx }: { ctx: IPortalContext }) => {
  const { t, locale } = useLocale();
  const row = ctx.data.room.rows.find((row) => row.id === ctx.itemId);
  const presence = useRoomPresence(ctx.identity.userId);
  if (!row) return <EmptyState title={t('empty')} description={t('emptyHint')} />;
  const materials = ctx.data.material.rows.filter(
    (item) =>
      item.courseId === row.courseId &&
      item.published &&
      (ctx.role === 'teacher' || item.studentAllowed !== false),
  );
  const student = ctx.data.participant.rows.find((item) => item.id === ctx.identity.userId);
  const memberIds = [...new Set([...row.members, ctx.identity.userId])];
  const online = memberIds.filter((id) => presence.statusFor(id) === 'online').length;
  const known = memberIds.some((id) => presence.statusFor(id) !== 'unknown');
  return (
    <Stack>
      <RoomConversation
        key={row.id}
        row={row}
        teacher={ctx.role === 'teacher'}
        memberSummary={
          <Badge icon="users" tone={known && online ? 'positive' : 'neutral'}>
            {known ? `${online}/${memberIds.length} ${t('onlineShort')}` : memberIds.length}
          </Badge>
        }
        author={
          ctx.role === 'teacher'
            ? t('teacher')
            : student
              ? readText(student.name, locale)
              : t('student')
        }
        materials={
          <Stack compact>
            {materials.map((item) => (
              <Link
                key={item.id}
                variant="row"
                selectable
                href={`/portal#${routePath(ctx.role, 'material', item.courseId, item.id)}`}
              >
                <span>{readText(item.title, locale)}</span>
                <Icon name="chevron" />
              </Link>
            ))}
          </Stack>
        }
        members={
          <Stack compact>
            {ctx.data.participant.rows
              .filter((item) => row.members.includes(item.id))
              .map((item) => (
                <PersonIdentity
                  key={item.id}
                  name={readText(item.name, locale)}
                  detail={readText(item.region, locale)}
                  presence={presence.statusFor(item.id)}
                  presenceLabel={t(presence.statusFor(item.id))}
                />
              ))}
            {!row.members.includes(ctx.identity.userId) && (
              <PersonIdentity
                name={
                  ctx.role === 'teacher'
                    ? t('teacher')
                    : student
                      ? readText(student.name, locale)
                      : t('student')
                }
                detail={t('currentViewer')}
                presence={presence.current}
                presenceLabel={t(presence.current)}
              />
            )}
          </Stack>
        }
        onSave={(item) => ctx.run(() => ctx.data.room.save(item))}
      />
    </Stack>
  );
};
