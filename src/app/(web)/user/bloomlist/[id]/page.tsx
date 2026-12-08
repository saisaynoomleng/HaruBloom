'use client';

import { useParams } from 'next/navigation';
import React from 'react';

const TodoListsPage = () => {
  const params = useParams<{ id: string }>();
  const { id } = params;

  return <div>TodoListsPage for {id}</div>;
};

export default TodoListsPage;
