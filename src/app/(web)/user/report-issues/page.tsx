'use client';

import type React from 'react';
import { Bounded } from '@/components/shared/Bounded';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useCreateReportIssue } from './_hooks/useCreateReportIssue.hook';
import { ReportIssueForm } from './_components/ReportIssueForm';

const UserReportIssuesPage = (): React.JSX.Element => {
  const createAction = useCreateReportIssue();

  return (
    <Bounded as={'main'} spacing="lg">
      <UserDashboardHero
        title="report issues"
        eyebrow="Help us make things better"
        body1={` Something not working as expected? Let us know. Your reports help us find problems, understand what's happening, and make Harubloom a more reliable place for everyone.`}
        body2={`Describe what went wrong and include a screenshot if it helps explain the issue. Every detail gives us a better chance of finding the cause and fixing it.`}
      />

      <ReportIssueForm
        action={async (input) => await createAction.mutateAsync(input)}
      />
    </Bounded>
  );
};

export default UserReportIssuesPage;
