import { mockItems, mockUsers } from "./mock-data";
import type { Item, ItemStatus, ItemCategory, User } from "./types";

// Simulate network delay
const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function getItems(filters?: {
  query?: string;
  category?: ItemCategory | "all";
  status?: ItemStatus | "all";
}): Promise<Item[]> {
  await delay(200);
  
  let items = mockItems.map(item => ({
    ...item,
    user: mockUsers.find(u => u.id === item.userId),
  }));

  if (!filters) {
    return items;
  }

  if (filters.query) {
    const lowercasedQuery = filters.query.toLowerCase();
    items = items.filter(item => 
      item.title.toLowerCase().includes(lowercasedQuery) ||
      item.description.toLowerCase().includes(lowercasedQuery)
    );
  }

  if (filters.category && filters.category !== "all") {
    items = items.filter(item => item.category === filters.category);
  }

  if (filters.status && filters.status !== "all") {
    items = items.filter(item => item.status === filters.status);
  }

  return items;
}

export async function getItemById(id: string): Promise<Item | undefined> {
  await delay(200);
  const item = mockItems.find(item => item.id === id);
  if (item) {
    return {
      ...item,
      user: mockUsers.find(u => u.id === item.userId),
    };
  }
  return undefined;
}

export async function getUserById(id: string): Promise<User | undefined> {
  await delay(100);
  return mockUsers.find(user => user.id === id);
}

export async function getItemsByUserId(userId: string): Promise<Item[]> {
  await delay(200);
  return mockItems.filter(item => item.userId === userId);
}

export async function createItem(itemData: Omit<Item, 'id' | 'user'>): Promise<Item> {
  await delay(500);
  const newItem: Item = {
    id: String(mockItems.length + 1),
    ...itemData,
    user: mockUsers.find(u => u.id === itemData.userId),
  };
  mockItems.unshift(newItem);
  return newItem;
}

export async function updateItemStatus(itemId: string, status: ItemStatus): Promise<Item | undefined> {
  await delay(300);
  const itemIndex = mockItems.findIndex(item => item.id === itemId);
  if (itemIndex > -1) {
    mockItems[itemIndex].status = status;
    return {
      ...mockItems[itemIndex],
      user: mockUsers.find(u => u.id === mockItems[itemIndex].userId),
    };
  }
  return undefined;
}
