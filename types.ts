
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Editor';
  status: 'Active' | 'Inactive' | 'Pending';
  joinedDate: string;
}

export interface StatData {
  title: string;
  value: string | number;
  change: number;
  type: 'users' | 'orders' | 'revenue';
}
