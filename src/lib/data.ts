
export type FamilyMember = {
  id: string;
  name: string;
  parentId: string | null;
  avatarUrl: string;
  role?: string;
};

export type FamilyEvent = {
  id: string;
  title: string;
  date: string;
  description: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
};

export type ArisanPayment = {
  id: string;
  memberId: string;
  memberName: string;
  amount: number;
  date: string;
};

export const familyMembers: FamilyMember[] = [
  { id: '0', name: 'Rasijan Family', parentId: null, avatarUrl: 'https://picsum.photos/seed/family/100/100', role: 'Family Root' },
  { id: '1', name: 'Grandpa Joe', parentId: '0', avatarUrl: 'https://picsum.photos/seed/gm1/100/100', role: 'Patriarch' },
  { id: '2', name: 'Grandma Sue', parentId: '0', avatarUrl: 'https://picsum.photos/seed/gf1/100/100', role: 'Matriarch' },
  { id: '3', name: 'John Doe', parentId: '1', avatarUrl: 'https://picsum.photos/seed/p1/100/100', role: 'Father' },
  { id: '4', name: 'Jane Doe', parentId: '2', avatarUrl: 'https://picsum.photos/seed/m1/100/100', role: 'Mother' },
  { id: '5', name: 'Peter Jones', parentId: '1', avatarUrl: 'https://picsum.photos/seed/p2/100/100', role: 'Uncle' },
  { id: '6', name: 'Mary Jones', parentId: '2', avatarUrl: 'https://picsum.photos/seed/m2/100/100', role: 'Aunt' },
  { id: '7', name: 'Chris Doe', parentId: '3', avatarUrl: 'https://picsum.photos/seed/c1/100/100', role: 'Son' },
  { id: '8', name: 'Anna Doe', parentId: '3', avatarUrl: 'https://picsum.photos/seed/c2/100/100', role: 'Daughter' },
  { id: '9', name: 'Ben Jones', parentId: '5', avatarUrl: 'https://picsum.photos/seed/c3/100/100', role: 'Cousin' },
];

export const nextEvent: FamilyEvent = {
  id: 'evt1',
  title: 'Annual Family Arisan & Potluck',
  date: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  description: 'Get ready for our yearly gathering! This time it\'s at John & Jane\'s place. Bring your best dish!',
};

export const announcements: Announcement[] = [
  {
    id: 'ann1',
    title: 'New Baby on the Way!',
    content: 'We are overjoyed to announce that Chris and his partner are expecting their first child in December. Let\'s prepare a warm welcome for the newest member of our family!',
    author: 'Jane Doe',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'ann2',
    title: 'Graduation Celebration for Anna',
    content: 'A big congratulations to Anna for graduating with honors! We are so proud of you. A small celebration will be held this weekend.',
    author: 'John Doe',
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const arisanPayments: ArisanPayment[] = [
  { id: 'p1', memberId: '3', memberName: 'John Doe', amount: 50, date: new Date().toISOString() },
  { id: 'p2', memberId: '4', memberName: 'Jane Doe', amount: 50, date: new Date().toISOString() },
  { id: 'p3', memberId: '5', memberName: 'Peter Jones', amount: 50, date: new Date().toISOString() },
  { id: 'p4', memberId: '6', memberName: 'Mary Jones', amount: 50, date: new Date().toISOString() },
];

export const getFamilyMemberById = (id: string) => familyMembers.find(m => m.id === id);

export const arisanParticipants = familyMembers.filter(m => m.id !== '1' && m.id !== '2' && m.id !== '0');
