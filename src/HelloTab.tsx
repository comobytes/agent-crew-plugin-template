import { useEffect, useState } from 'react';
import { Alert, Card, Typography } from 'antd';
import styled from 'styled-components';
import type { WebPluginContext } from '@comobytes/agent-crew-sdk/web';

const Page = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.token.marginSM}px;
  padding: ${({ theme }) => theme.token.padding}px;
`;

type HelloTabProps = { ctx: WebPluginContext };

export const HelloTab = ({ ctx }: HelloTabProps) => {
  const [message, setMessage] = useState('Loading…');
  const [error, setError] = useState('');

  useEffect(() => {
    ctx.api<{ message: string }>('/hello').then((r) => setMessage(r.message)).catch((e: Error) => setError(e.message));
  }, [ctx]);

  return (
    <Page>
      {error
        ? <Alert
            type="error"
            title={error}
          />
        : <Card size="small">
          <Typography.Text>{message}</Typography.Text>
        </Card>}
    </Page>
  );
};
