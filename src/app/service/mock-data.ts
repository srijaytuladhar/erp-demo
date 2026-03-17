import { LocalStorageService } from './local-storage.service';

export const MOCK_USERS = [
  { userid: 1, fullName: 'Admin User', email: 'admin@example.com', role: 'ADMIN', status: 'APPROVED', username: 'admin', officeStatus: 'success' },
  { userid: 2, fullName: 'Demo User', email: 'user@example.com', role: 'USER', status: 'APPROVED', username: 'user', officeStatus: 'danger' },
  { userid: 3, fullName: 'Manager Account', email: 'manager@example.com', role: 'MANAGER', status: 'APPROVED', username: 'manager', officeStatus: 'success' }
];

export const MOCK_CATEGORIES = [
  { id: 1, name: 'Electronics', description: 'Gagdets and devices' },
  { id: 2, name: 'Furniture', description: 'Office and home furniture' },
  { id: 3, name: 'Stationery', description: 'Office supplies' }
];

export const MOCK_ROLES = ['ADMIN', 'USER', 'MANAGER', 'GUEST'];

export const MOCK_ITEMS = [
  { id: 1, name: 'MacBook Pro 14"', stock: 15, vendor: 'Apple Inc.', serialNo: 'SN001', unit: 'Pcs', category: 1, createdDate: '2024-03-01' },
  { id: 2, name: 'Dell UltraSharp Monitor', stock: 8, vendor: 'Dell Tech', serialNo: 'SN002', unit: 'Pcs', category: 1, createdDate: '2024-03-02' },
  { id: 3, name: 'Ergonomic Chair', stock: 25, vendor: 'Herman Miller', serialNo: 'SN003', unit: 'Pcs', category: 2, createdDate: '2024-03-05' },
  { id: 4, name: 'Standing Desk', stock: 12, vendor: 'IKEA', serialNo: 'SN004', unit: 'Pcs', category: 2, createdDate: '2024-03-10' },
  { id: 5, name: 'Wireless Mouse', stock: 50, vendor: 'Logitech', serialNo: 'SN005', unit: 'Pcs', category: 1, createdDate: '2024-03-12' }
];

export const MOCK_PROJECTS = [
  { id: 1, projectName: 'Internal Infrastructure Upgrade', projectCode: 'PRJ-001', createdDate: '2024-01-15' },
  { id: 2, projectName: 'Client Portal Development', projectCode: 'PRJ-002', createdDate: '2024-02-20' },
  { id: 3, projectName: 'IMS Optimization', projectCode: 'PRJ-003', createdDate: '2024-03-01' }
];

export const MOCK_NOTIFICATIONS = {
  storeRequisition: 5,
  overdueStoreRequisitions: 2,
  purchaseRequest: 8,
  purchaseOrder: 3,
  travelApprovalPlan: 4,
  programProcurement: 1,
  eventReport: 0,
  localTransportFare: 12,
  travelExpense: 7,
  ticketManagement: 15,
  ticketManagementProgress: 5,
  docusignAssigned: 2,
  paymentApproved: 10,
  fixedAsset: 3,
  assetHandover: 1,
  officeStatus: 'AVAILABLE'
};

export const MOCK_STORE_REQUISITIONS = [
  { 
    id: 1, requestedBy: 'Admin User', usedProject: 'PRJ-001', purpose: 'Hardware Upgrade', item: '[{"name":"MacBook Pro 14\\"","quantity":1}]', stage: 'FINAL', status: 'APPROVED', 
    submittedBy: 'Admin User', submittedDate: '2024-03-10', items: [{ name: 'MacBook Pro 14"', quantity: 1 }] 
  },
  { 
    id: 2, requestedBy: 'Demo User', usedProject: 'PRJ-002', purpose: 'Client Meeting', item: '[{"name":"Dell UltraSharp Monitor","quantity":1}]', stage: 'VERIFICATION', status: 'PENDING', 
    submittedBy: 'Demo User', submittedDate: '2024-03-12', items: [{ name: 'Dell UltraSharp Monitor', quantity: 1 }] 
  }
];

export const MOCK_PRODUCT_ORDERS = [
  { 
    id: 1, vendorName: 'Global Tech Solutions', subTotal: 1500, totalAmount: 1695, stage: 'FINAL', status: 'APPROVED', 
    submittedBy: 'Admin User', submittedDate: '2024-03-05', products: [{ description: 'Server Rack', quantity: 1, unitPrice: 1500, linePrice: 1500, vatAmount: 195 }] 
  },
  { 
    id: 2, vendorName: 'Office Depot', subTotal: 500, totalAmount: 565, stage: 'VERIFICATION', status: 'PENDING', 
    submittedBy: 'Demo User', submittedDate: '2024-03-15', products: [{ description: 'Office Chairs', quantity: 2, unitPrice: 250, linePrice: 500, vatAmount: 65 }] 
  }
];

export const MOCK_TRAVEL_PLANS = [
  { 
    id: 1, purpose: 'On-site implementation', researchSite: 'Kathmandu', modeOfTransport: 'Flight', submittedBy: 'Admin User', 
    submittedDate: '2024-03-01', stage: 'FINAL', status: 'APPROVED', 
    travel: [{ projectName: 'PRJ-001', budget: 500, travelStartDate: new Date('2024-04-01'), travelEndDate: new Date('2024-04-05'), fromLocation: 'Pokhara', toLocation: 'Kathmandu', preferredTime: 'Morning' }],
    lodgin: [],
    vehicleSection: []
  }
];

export const MOCK_EVENT_REPORTS = [
  { 
    id: 1, eventTitle: 'Annual General Meeting', projectName: 'PRJ-001', location: 'Kathmandu', dateOfTheEvent: new Date('2024-03-20'), 
    objective: 'Review annual progress', status: 'APPROVED', stage: 'FINAL', submittedBy: 'Admin User' 
  }
];

export const MOCK_GRNS = [
  { 
    id: 1, vendorName: 'Global Tech Solutions', grandTotal: 1695, submittedBy: 'Admin User', submittedDate: '2024-03-06', 
    products: [{ description: 'Server Rack', quantity: 1, unitPrice: 1500, linePrice: 1500, vatAmount: 195 }] 
  }
];

export const MOCK_PAYMENTS = [
  { id: 1, feature: 'Hardware Purchase', status: 'APPROVED', submittedBy: 'Admin User', daysRemaining: 5, paymentCollected: true },
  { id: 2, feature: 'Office Rent', status: 'PENDING', submittedBy: 'Demo User', daysRemaining: 12, paymentCollected: false }
];

export const MOCK_TICKETS = [
  { id: 1, ticketTitle: 'VPN Access Issue', status: 'OPEN', submittedBy: 'Demo User', createdDate: '2024-03-15' },
  { id: 2, ticketTitle: 'New Laptop Request', status: 'IN_PROGRESS', submittedBy: 'Admin User', createdDate: '2024-03-10' }
];

export const MOCK_USER_PROFILE = {
  userid: 1,
  fullName: 'Admin User',
  email: 'admin@ims.com',
  phoneNumber: '9800000000',
  address: 'Kathmandu, Nepal',
  role: 'ADMIN',
  designation: 'System Administrator',
  department: 'IT'
};

export const MOCK_BROADCASTS = [
  { id: 1, message: 'System maintenance scheduled for Sunday.', durationDays: 7, active: true },
  { id: 2, message: 'Welcome to the new IMS Demo!', durationDays: 30, active: true }
];

export const MOCK_DOCUSIGN = [
  { id: 1, documentName: 'Employment Contract', status: 'SIGNED', submittedBy: 'Admin User', createdDate: '2024-03-01' },
  { id: 2, documentName: 'NDA', status: 'PENDING', submittedBy: 'Demo User', createdDate: '2024-03-10' }
];

export const MOCK_TRAVEL_EXPENSES = [
  { id: 1, purpose: 'Client Meeting', totalAmount: 120, status: 'APPROVED', submittedBy: 'Admin User', submittedDate: '2024-03-05' }
];

export function seedLocalStorage(storageService: LocalStorageService) {
  if (storageService.getAll('users').length === 0) {
    storageService.setAll('users', MOCK_USERS);
  }
  if (storageService.getAll('category').length === 0) {
    storageService.setAll('category', MOCK_CATEGORIES);
  }
  if (storageService.getAll('items').length === 0) {
    storageService.setAll('items', MOCK_ITEMS);
  }
  if (storageService.getAll('projects').length === 0) {
    storageService.setAll('projects', MOCK_PROJECTS);
  }
  if (storageService.getAll('store_requisitions').length === 0) {
    storageService.setAll('store_requisitions', MOCK_STORE_REQUISITIONS);
  }
  if (storageService.getAll('product_orders').length === 0) {
    storageService.setAll('product_orders', MOCK_PRODUCT_ORDERS);
  }
  if (storageService.getAll('travel_plans').length === 0) {
    storageService.setAll('travel_plans', MOCK_TRAVEL_PLANS);
  }
  if (storageService.getAll('event_reports').length === 0) {
    storageService.setAll('event_reports', MOCK_EVENT_REPORTS);
  }
  if (storageService.getAll('grns').length === 0) {
    storageService.setAll('grns', MOCK_GRNS);
  }
  if (storageService.getAll('payments').length === 0) {
    storageService.setAll('payments', MOCK_PAYMENTS);
  }
  if (storageService.getAll('tickets').length === 0) {
    storageService.setAll('tickets', MOCK_TICKETS);
  }
  if (storageService.getAll('broadcasts').length === 0) {
    storageService.setAll('broadcasts', MOCK_BROADCASTS);
  }
  if (storageService.getAll('docusign').length === 0) {
    storageService.setAll('docusign', MOCK_DOCUSIGN);
  }
  if (storageService.getAll('travel_expenses').length === 0) {
    storageService.setAll('travel_expenses', MOCK_TRAVEL_EXPENSES);
  }
  if (!localStorage.getItem('user_profile')) {
    localStorage.setItem('user_profile', JSON.stringify(MOCK_USER_PROFILE));
  }
  if (!localStorage.getItem('dashboard_badge')) {
    localStorage.setItem('dashboard_badge', JSON.stringify(MOCK_NOTIFICATIONS));
  }
}
