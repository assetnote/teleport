/**
 * Teleport
 * Copyright (C) 2025 Gravitational, Inc.
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <http://www.gnu.org/licenses/>.
 */

import { useMemo, useState, type ReactNode } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import styled from 'styled-components';

import {
  Box,
  ButtonSecondary,
  Card,
  Flex,
  H2,
  Label,
  Link,
  Text,
} from 'design';
import ButtonIcon from 'design/ButtonIcon';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  CircleCheck,
  CircleCross,
  Warning,
  WarningCircle,
} from 'design/Icon';
import {
  TabBorder,
  TabContainer,
  TabsContainer,
  useSlidingBottomBorderTabs,
} from 'design/Tabs';
import { HoverTooltip } from 'design/Tooltip';

import { FeatureBox } from 'teleport/components/Layout';
import cfg from 'teleport/config';

type TabId = 'overview' | 'activity' | 'settings';

export function DiscoveryStatus() {
  const tabs = useMemo(
    () =>
      [
        { id: 'overview', label: 'Overview' },
        { id: 'activity', label: 'Activity' },
        { id: 'settings', label: 'Settings' },
      ] as const,
    []
  );

  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const { borderRef, parentRef } = useSlidingBottomBorderTabs({ activeTab });

  return (
    <FeatureBox css={{ maxWidth: '1400px', paddingTop: '16px' }}>
      <Flex alignItems="center" justifyContent="space-between" mb={3}>
        <Flex alignItems="center">
          <HoverTooltip position="bottom" tipContent="Back to Integrations">
            <ButtonIcon as={RouterLink} to={cfg.routes.integrations} mr={2}>
              <ArrowLeft size="medium" />
            </ButtonIcon>
          </HoverTooltip>
          <Text bold fontSize={6} mr={2}>
            aws-integration-org-foo
          </Text>
        </Flex>
      </Flex>
      <SmallTabsContainer ref={parentRef} withBottomBorder={false} mb={4}>
        {tabs.map(t => (
          <SmallTab
            key={t.id}
            data-tab-id={t.id}
            selected={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </SmallTab>
        ))}
        <TabBorder ref={borderRef} />
      </SmallTabsContainer>

      {activeTab === 'overview' ? <OverviewTab /> : <ComingSoonTab />}
    </FeatureBox>
  );
}

function ComingSoonTab() {
  return (
    <Card p={4}>
      <H2 mb={1}>Coming soon</H2>
      <Text color="text.slightlyMuted">
        This tab is stubbed for now. Only the Overview layout is implemented.
      </Text>
    </Card>
  );
}

function OverviewTab() {
  return (
    <Flex flexDirection="column" gap={4}>
      <IntegrationHealthCard />
      <IssuesAndAlertsCard />
    </Flex>
  );
}

function IntegrationHealthCard() {
  const [isConfigOpen, setIsConfigOpen] = useState(false);

  return (
    <Card p={4}>
      <H2 mb={3}>Integration Health</H2>

      <Flex flexDirection="column" gap={2}>
        <StatusRow
          label="Connection:"
          content={
            <Flex alignItems="center" gap={2} flexWrap="wrap">
              <Pill kind="success" icon={<CircleCheck size={16} />}>
                Active
              </Pill>
              <Text color="text.slightlyMuted">(verified 5 minutes ago)</Text>
            </Flex>
          }
        />

        <StatusRow
          label="Discovery:"
          content={
            <Flex alignItems="center" gap={2} flexWrap="wrap">
              <Pill kind="warning" icon={<WarningCircle size={16} />}>
                Warning
              </Pill>
              <Link
                as={RouterLink}
                to="#"
                onClick={e => e.preventDefault()}
                typography="body3"
              >
                <Flex as="span" alignItems="center" gap={1}>
                  <span>6 issues detected</span>
                  <ArrowRight size={16} />
                </Flex>
              </Link>
            </Flex>
          }
        />

        <StatusRow
          label="Resources:"
          content={
            <Text typography="body3">
              7 Discovered (EC2: 3, RDS: 1, EKS: 3)
            </Text>
          }
        />
      </Flex>

      <Box mt={4}>
        <Flex
          alignItems="center"
          gap={2}
          onClick={() => setIsConfigOpen(v => !v)}
          role="button"
          tabIndex={0}
          css={{ cursor: 'pointer' }}
        >
          <ButtonIcon
            aria-label={
              isConfigOpen
                ? 'Collapse configuration details'
                : 'Expand configuration details'
            }
            onClick={e => {
              e.stopPropagation();
              setIsConfigOpen(v => !v);
            }}
          >
            <ChevronDown
              size={18}
              style={{
                transform: isConfigOpen ? 'rotate(180deg)' : undefined,
                transition: 'transform 150ms ease',
              }}
            />
          </ButtonIcon>
          <Text typography="body2" bold>
            Configuration details
          </Text>
        </Flex>

        {isConfigOpen && (
          <Box mt={3}>
            <KeyValue
              label="Role ARN:"
              value="arn:aws:iam::144991380191:role/TeleportIntegrationRole"
            />
            <KeyValue label="Organization:" value="o-abc123def" />
            <KeyValue label="Last scan:" value="10 minutes ago" />
            <KeyValue label="Next scan:" value="20 minutes from now" />
            <KeyValue label="Regions:" value="All AWS Regions" />
          </Box>
        )}
      </Box>
    </Card>
  );
}

function IssuesAndAlertsCard() {
  return (
    <Card p={4}>
      <Flex alignItems="center" justifyContent="space-between" mb={3}>
        <Flex alignItems="center" gap={2}>
          <Warning size={18} color="text.slightlyMuted" />
          <H2>Issues and Alerts (6)</H2>
        </Flex>
        <ButtonSecondary size="small" onClick={() => {}}>
          Fix Issues
        </ButtonSecondary>
      </Flex>

      <Flex gap={5} flexWrap="wrap">
        <Box flex="1" minWidth="320px">
          <Text bold mb={2}>
            High Priority (3)
          </Text>
          <IssueItem
            kind="danger"
            icon={<CircleCross size={18} color="error.main" />}
            text="1 EC2 instance failed to enroll"
          />
          <IssueItem
            kind="danger"
            icon={<CircleCross size={18} color="error.main" />}
            text="Discovery scan failed due to insufficient permissions"
          />
          <IssueItem
            kind="danger"
            icon={<CircleCross size={18} color="error.main" />}
            text="AWS Organization access has been suspended"
          />
        </Box>

        <Box flex="1" minWidth="320px">
          <Text bold mb={2}>
            Warnings (3)
          </Text>
          <IssueItem
            kind="warning"
            icon={<WarningCircle size={18} color="warning.main" />}
            text="3 resources are missing required tags"
          />
          <IssueItem
            kind="warning"
            icon={<WarningCircle size={18} color="warning.main" />}
            text="Discovery scan timed out in 2 regions"
          />
          <IssueItem
            kind="warning"
            icon={<WarningCircle size={18} color="warning.main" />}
            text="RDS database connection failed - security group misconfiguration"
          />
        </Box>
      </Flex>
    </Card>
  );
}

function StatusRow(props: { label: string; content: ReactNode }) {
  return (
    <Flex gap={2} flexWrap="wrap" alignItems="center">
      <Text typography="body2" bold>
        {props.label}
      </Text>
      {props.content}
    </Flex>
  );
}

function Pill(props: {
  kind: 'success' | 'warning' | 'danger' | 'secondary';
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Label
      kind={props.kind}
      css={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
    >
      {props.icon}
      <Text typography="body4" css={{ color: 'inherit' }}>
        {props.children}
      </Text>
    </Label>
  );
}

function KeyValue(props: { label: string; value: string }) {
  return (
    <Flex gap={2} flexWrap="wrap" mb={1}>
      <Text typography="body3" bold>
        {props.label}
      </Text>
      <Text typography="body3">{props.value}</Text>
    </Flex>
  );
}

function IssueItem(props: {
  kind: 'danger' | 'warning';
  icon: ReactNode;
  text: string;
}) {
  return (
    <Flex gap={2} alignItems="flex-start" mb={2}>
      <Box mt="2px">{props.icon}</Box>
      <Text typography="body3">{props.text}</Text>
    </Flex>
  );
}

const SmallTabsContainer = styled(TabsContainer)`
  gap: ${p => p.theme.space[3]}px;
`;

const SmallTab = styled(TabContainer)`
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  padding: ${p => p.theme.space[2]}px ${p => p.theme.space[2]}px;
`;
