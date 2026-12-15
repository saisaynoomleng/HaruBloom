'use client';

import type React from 'react';
import { ReportIssueForm } from '@/components/forms/user/ReportIssueForm';
import { Bounded } from '@/components/shared/Bounded';
import { UserDashboardHero } from '@/components/user/UserDashboardHero';
import { useCreateReportIssue } from '@/hooks/user/report-issues.hook';

const UserReportIssuesPage = (): React.JSX.Element => {
  const createReportAction = useCreateReportIssue();

  return (
    <Bounded as={'main'} spacing="lg">
      <UserDashboardHero
        title="report issues"
        eyebrow="Help us make things better"
        body1={` Something not working as expected? Let us know. Your reports help us find problems, understand what's happening, and make Harubloom a more reliable place for everyone.`}
        body2={`Describe what went wrong and include a screenshot if it helps explain the issue. Every detail gives us a better chance of finding the cause and fixing it.`}
      />

      <ReportIssueForm
        action={async (input) => await createReportAction.mutateAsync(input)}
      />
    </Bounded>
  );
};

export default UserReportIssuesPage;
