/* ============================================
   Hotel Management System - Mock Data
   ============================================ */

const DATA = {
    /* ----- Users ----- */
    users: [
        { id: 1, name: 'Ustat Singh', email: 'ustat@nanihal.com', password: 'admin123', role: 'admin', avatar: 'US' },
        { id: 2, name: 'Shivam Kalia', email: 'shivam@email.com', password: 'guest123', role: 'customer', avatar: 'SK', phone: '+91 9876543210', address: 'Janakpuri, New Delhi', loyalty: 'Gold' },
        { id: 3, name: 'Yashvit', email: 'yashvit@email.com', password: 'guest123', role: 'customer', avatar: 'YV', phone: '+91 9123456780', address: 'Dwarka, New Delhi', loyalty: 'Platinum' },
        { id: 4, name: 'Harsh', email: 'harsh@nanihal.com', password: 'staff123', role: 'staff', subRole: 'receptionist', avatar: 'HR' },
        { id: 5, name: 'Tanisha', email: 'tanisha@nanihal.com', password: 'staff123', role: 'staff', subRole: 'housekeeping', avatar: 'TN' },
        { id: 6, name: 'Ayush', email: 'ayush@nanihal.com', password: 'staff123', role: 'staff', subRole: 'chef', avatar: 'AY' },
        { id: 7, name: 'Harita', email: 'harita@email.com', password: 'guest123', role: 'customer', avatar: 'HT', phone: '+91 9988776655', address: 'Rohini, New Delhi', loyalty: 'Silver' },
    ],

    /* ----- Rooms ----- */
    rooms: [
    { id: 101, number: '101', type: 'Mittii Stay', floor: 1, price: 1200, status: 'available', cleanStatus: 'clean', image: '../images/rooms/mittii-stay.jpeg', amenities: ['WiFi', 'TV', 'AC'], maxGuests: 2, icon: 'fa-bed', description: 'Cozy mitti-scented room with village vibes.' },
    { id: 102, number: '102', type: 'Mittii Stay', floor: 1, price: 1200, status: 'occupied', cleanStatus: 'occupied', image: '../images/rooms/mittii-stay.jpeg', amenities: ['WiFi', 'TV', 'AC'], maxGuests: 2, icon: 'fa-bed', description: 'Simple peaceful nani ghar experience.' },
    { id: 103, number: '103', type: 'Pind Room', floor: 1, price: 2000, status: 'available', cleanStatus: 'clean', image: '../images/rooms/pind-room.jpeg', amenities: ['WiFi', 'TV', 'AC', 'Balcony'], maxGuests: 3, icon: 'fa-bed', description: 'Spacious Punjabi pind themed room.' },
    { id: 201, number: '201', type: 'Pind Room', floor: 2, price: 2000, status: 'occupied', cleanStatus: 'dnd', image: '../images/rooms/pind-room.jpeg', amenities: ['WiFi', 'TV', 'AC', 'Balcony'], maxGuests: 3, icon: 'fa-bed', description: 'Village balcony feel.' },
    { id: 202, number: '202', type: 'Khet View Room', floor: 2, price: 3500, status: 'available', cleanStatus: 'clean', image: '../images/rooms/khet-view.jpeg', amenities: ['WiFi', 'TV', 'AC'], maxGuests: 4, icon: 'fa-star', description: 'Beautiful farm (khet) facing room.' },
    { id: 203, number: '203', type: 'Khet View Room', floor: 2, price: 3500, status: 'reserved', cleanStatus: 'clean', image: '../images/rooms/khet-view.jpeg', amenities: ['WiFi', 'TV', 'AC'], maxGuests: 4, icon: 'fa-star', description: 'Peaceful natural surroundings.' },
    { id: 302, number: '302', type: 'Pind Room', floor: 3, price: 2200, status: 'available', cleanStatus: 'dirty', image: '../images/rooms/pind-room.jpeg', amenities: ['WiFi', 'TV', 'AC'], maxGuests: 3, icon: 'fa-bed', description: 'Rustic premium village room.' },
    { id: 303, number: '303', type: 'Nani\'s Aangan Room', floor: 3, price: 6000, status: 'available', cleanStatus: 'clean', image: '../images/rooms/nani-aangan.jpeg', amenities: ['WiFi', 'TV', 'AC', 'Living Room'], maxGuests: 6, icon: 'fa-crown', description: 'Full nani house experience.' },
    ],

    /* ----- Bookings ----- */
    bookings: [
        { id: 'BK001', guestId: 2, guestName: 'Shivam Kalia', roomNumber: '102', roomType: 'Mittii Stay', checkIn: '2026-03-01', checkOut: '2026-03-04', status: 'checked-in', amount: 3600, paymentStatus: 'paid', guests: 2 },
        { id: 'BK002', guestId: 3, guestName: 'Yashvit', roomNumber: '201', roomType: 'Pind Room', checkIn: '2026-03-01', checkOut: '2026-03-05', status: 'checked-in', amount: 8000, paymentStatus: 'paid', guests: 2 },
        { id: 'BK003', guestId: 7, guestName: 'Harita', roomNumber: '203', roomType: 'Khet View Room', checkIn: '2026-03-02', checkOut: '2026-03-06', status: 'confirmed', amount: 14000, paymentStatus: 'paid', guests: 3 },
    ],


    /* ----- Restaurant Menu ----- */
    menuItems: [
    { id: 1, name: 'Aloo Paratha', category: 'Breakfast', price: 120, veg: true, image: '../images/menu/aloo-paratha.png', description: 'Stuffed paratha with butter & curd.', available: true },
    { id: 2, name: 'Chole Bhature', category: 'Breakfast', price: 150, veg: true, image: '../images/menu/chole-bhature.jpg', description: 'Spicy chole with fluffy bhature.', available: true },
    { id: 3, name: 'Poha', category: 'Breakfast', price: 80, veg: true, image: '../images/menu/poha.jpg', description: 'Light poha with peanuts.', available: true },
    { id: 4, name: 'Dal Makhani', category: 'Lunch', price: 220, veg: true, image: '../images/menu/dal-makhani.jpg', description: 'Creamy slow-cooked dal.', available: true },
    { id: 5, name: 'Paneer Butter Masala', category: 'Lunch', price: 250, veg: true, image: '../images/menu/paneer-butter-masala.png', description: 'Paneer in rich gravy.', available: true },
    { id: 6, name: 'Butter Chicken', category: 'Lunch', price: 280, veg: false, image: '../images/menu/butter-chicken.jpeg', description: 'Classic creamy chicken curry.', available: true },
    { id: 7, name: 'Rajma Chawal', category: 'Dinner', price: 180, veg: true, image: '../images/menu/rajma-chawal.png', description: 'Rajma served with rice.', available: true },
    { id: 8, name: 'Sarso Ka Saag', category: 'Dinner', price: 160, veg: true, image: '../images/menu/sarso-ka-saag.png', description: 'Classic Punjabi mustard greens served with makki di roti.', available: true },
    { id: 9, name: 'Masala Chai', category: 'Beverages', price: 40, veg: true, image: '../images/menu/masala-chai.png', description: 'Traditional chai.', available: true },
    { id: 10, name: 'Lassi', category: 'Beverages', price: 60, veg: true, image: '../images/menu/lassi.png', description: 'Sweet/salted yogurt drink.', available: true },
    { id: 11, name: 'Gulab Jamun', category: 'Desserts', price: 90, veg: true, image: '../images/menu/gulab-jamun.png', description: 'Soft syrup dessert.', available: true },
    { id: 12, name: 'Jalebi', category: 'Desserts', price: 80, veg: true, image: '../images/menu/jalebi.jpeg', description: 'Crispy sweet jalebi.', available: true },
    ],

    /* ----- Food Orders ----- */
    orders: [
        { id: 'ORD001', type: 'Room Service', location: 'Room 102', guestName: 'Shivam Kalia', items: [{ name: 'Aloo Paratha', qty: 1, price: 120 }], total: 120, status: 'Received', time: '08:15 AM', instructions: ''  },
        { id: 'ORD002', type: 'Room Service', location: 'Room 201', guestName: 'Yashvit', items: [{ name: 'Chole Bhature', qty: 1, price: 150 }, { name: 'Lassi', qty: 2, price: 60 }], total: 270, status: 'Preparing', time: '09:00 AM', instructions: 'Extra achar please' },
        { id: 'ORD003', type: 'Dine-in', location: 'Table 2', guestName: 'Harita', items: [{ name: 'Paneer Butter Masala', qty: 1, price: 250 }, { name: 'Tandoori Roti', qty: 4, price: 30 }, { name: 'Masala Chai', qty: 2, price: 40 }], total: 410, status: 'Received', time: '01:15 PM', instructions: '' },
        { id: 'ORD004', type: 'Room Service', location: 'Room 102', guestName: 'Shivam Kalia', items: [{ name: 'Dal Makhani', qty: 1, price: 220 }, { name: 'Jeera Rice', qty: 1, price: 120 }], total: 340, status: 'Delivered', time: '02:30 PM', instructions: '' },
        { id: 'ORD005', type: 'Dine-in', location: 'Table 5', guestName: 'Walk-in', items: [{ name: 'Butter Chicken', qty: 2, price: 280 }, { name: 'Tandoori Roti', qty: 6, price: 30 }], total: 740, status: 'Preparing', time: '08:00 PM', instructions: 'Less spicy' },
        { id: 'ORD006', type: 'Room Service', location: 'Room 203', guestName: 'Harita', items: [{ name: 'Rajma Chawal', qty: 1, price: 180 }, { name: 'Masala Chai', qty: 1, price: 40 }], total: 220, status: 'Received', time: '07:45 PM', instructions: '' },
        { id: 'ORD007', type: 'Dine-in', location: 'Table 1', guestName: 'Yashvit', items: [{ name: 'Poha', qty: 2, price: 80 }, { name: 'Lassi', qty: 2, price: 60 }], total: 280, status: 'Delivered', time: '10:30 AM', instructions: '' },
        { id: 'ORD008', type: 'Room Service', location: 'Room 303', guestName: 'Ustat Singh', items: [{ name: 'Gulab Jamun', qty: 2, price: 90 }, { name: 'Masala Chai', qty: 2, price: 40 }], total: 260, status: 'Preparing', time: '09:30 PM', instructions: 'Serve hot' },],

    /* ----- Staff ----- */
    staff: [
        { id: 4, name: 'Ustat Singh', email: 'ustat@nanihal.com', role: 'Receptionist', status: 'active', shift: 'Morning (6AM-2PM)', joined: '2024-03-15', phone: '+91 98201 11234' },
        { id: 5, name: 'Shivam Kalia', email: 'shivam@nanihal.com', role: 'Housekeeping', status: 'active', shift: 'Morning (6AM-2PM)', joined: '2024-06-01', phone: '+91 87654 22345' },
        { id: 6, name: 'Chef Yashvit', email: 'yashvit@nanihal.com', role: 'Chef', status: 'active', shift: 'Split (6AM-10AM, 5PM-10PM)', joined: '2023-01-10', phone: '+91 99871 33456' },
        { id: 8, name: 'Harsh', email: 'harsh@nanihal.com', role: 'Receptionist', status: 'active', shift: 'Evening (2PM-10PM)', joined: '2024-08-20', phone: '+91 96543 44567' },
        { id: 9, name: 'Tanisha', email: 'tanisha@nanihal.com', role: 'Housekeeping', status: 'active', shift: 'Evening (2PM-10PM)', joined: '2025-01-05', phone: '+91 91234 55678' },
        { id: 10, name: 'Ayush', email: 'ayush@nanihal.com', role: 'Chef', status: 'on-leave', shift: 'Evening (5PM-11PM)', joined: '2024-04-12', phone: '+91 88765 66789' },
        { id: 11, name: 'Harita', email: 'harita@nanihal.com', role: 'Housekeeping', status: 'active', shift: 'Night (10PM-6AM)', joined: '2025-02-15', phone: '+91 70123 77890' },
    ],

    /* ----- Reviews ----- */
    reviews: [
    { id: 1, guestName: 'Ustat Singh', rating: 5, comment: 'Excellent service and beautiful rooms. The staff was incredibly attentive. Will definitely return!', date: '2026-02-23', room: '103' },
    { id: 2, guestName: 'Shivam Kalia', rating: 4, comment: 'Great location and amenities. The restaurant food was outstanding. Minor issue with WiFi speed.', date: '2026-02-18', room: '202' },
    { id: 3, guestName: 'Tanisha', rating: 5, comment: 'The presidential suite was breathtaking. Best hotel experience I\'ve ever had!', date: '2026-01-10', room: '303' },
    { id: 4, guestName: 'Ayush', rating: 3, comment: 'Decent hotel but the check-in process was slow. Room was clean and comfortable though.', date: '2026-01-28', room: '101' },
    ],

    /* ----- Housekeeping Tasks ----- */
    tasks: [
        { id: 1, room: '302', task: 'Deep Clean', priority: 'high', assignedTo: 'Ustat Singh', status: 'pending', time: '09:00 AM' },
        { id: 2, room: '101', task: 'Standard Clean', priority: 'medium', assignedTo: 'Ustat Singh', status: 'pending', time: '10:00 AM' },
        { id: 3, room: '103', task: 'Restock Minibar', priority: 'low', assignedTo: 'Ustat Singh', status: 'completed', time: '08:00 AM' },
        { id: 4, room: '202', task: 'Replace Towels & Linens', priority: 'medium', assignedTo: 'Shivam Kalia', status: 'pending', time: '02:30 PM' },
        { id: 5, room: '401', task: 'Standard Clean', priority: 'medium', assignedTo: 'Ustat Singh', status: 'pending', time: '11:00 AM' },
        { id: 6, room: '303', task: 'VIP Preparation', priority: 'high', assignedTo: 'Shivam Kalia', status: 'pending', time: '03:00 PM' },
    ],

    /* ----- Maintenance Requests ----- */
    maintenanceRequests: [
        { id: 1, room: '301', issue: 'Broken AC unit', reportedBy: 'Ustat Singh', status: 'in-progress', date: '2026-02-28', priority: 'high' },
        { id: 2, room: '102', issue: 'Leaky faucet in bathroom', reportedBy: 'Shivam Kalia', status: 'pending', date: '2026-03-01', priority: 'medium' },
        { id: 3, room: '203', issue: 'TV remote not working', reportedBy: 'Harita', status: 'completed', date: '2026-02-27', priority: 'low' },
    ],

    /* ----- Notifications ----- */
    notifications: [
        { id: 1, title: 'New Booking', message: 'Ustat booked Mitti Stay 203 for Mar 2-6', time: '10 min ago', icon: 'fa-calendar-check', color: 'green', read: false },
        { id: 2, title: 'Check-out Alert', message: 'Room 304 check-out scheduled for today', time: '30 min ago', icon: 'fa-sign-out-alt', color: 'orange', read: false },
        { id: 3, title: 'Maintenance Required', message: 'Room 301 AC unit repair in progress', time: '1 hour ago', icon: 'fa-wrench', color: 'red', read: true },
        { id: 4, title: 'New Review', message: 'Shivam left a 5-star review', time: '2 hours ago', icon: 'fa-star', color: 'gold', read: true },
        { id: 5, title: 'Room Service Order', message: 'New order from Room 102 - 2 items', time: '3 hours ago', icon: 'fa-utensils', color: 'blue', read: true },
        { id: 6, title: 'Staff Update', message: 'Harita marked on leave for this week', time: '5 hours ago', icon: 'fa-user', color: 'purple', read: true },
    ],

    /* ----- Inventory (for Chef) ----- */
    inventory: [
        { id: 1, item: 'Basmati Rice', currentStock: 3, unit: 'kg', minStock: 5, category: 'Grains' },
        { id: 2, item: 'Paneer', currentStock: 2, unit: 'kg', minStock: 4, category: 'Dairy' },
        { id: 3, item: 'Fresh Cream', currentStock: 1, unit: 'L', minStock: 3, category: 'Dairy' },
        { id: 4, item: 'Milk', currentStock: 3, unit: 'L', minStock: 4, category: 'Dairy' },
        { id: 5, item: 'Mustard Oil', currentStock: 1, unit: 'bottle', minStock: 2, category: 'Pantry' },
    ],

    /* ----- Revenue Data (for charts) ----- */
    revenue: {
        daily: [4200, 3800, 5100, 4600, 5500, 4900, 6200],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        monthly: [85000, 92000, 88000, 95000, 102000, 98000],
        monthLabels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    },

    /* ----- Hotel Settings ----- */
    settings: {
        hotelName: 'The Nanihal Retreat',
        tagline: 'Wahi Bachpan, Wahi Pyar, Wahi Gha',
        currency: 'IND',
        currencySymbol: '₹',
        language: 'English',
        phone: '+91 9711873303',
        email: 'info@nanihal.com',
        address: 'Janak Puri,New Delhi 110058',
    }
};
