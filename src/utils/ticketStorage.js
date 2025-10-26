const STORAGE_KEY = 'ticketapp_tickets';

export function getTickets() {
	const saved = localStorage.getItem(STORAGE_KEY);
	return saved ? JSON.parse(saved) : [];
}

export function saveTicket(ticket) {
	const tickets = getTickets();
	const newTicket = {
		...ticket,
		id: Date.now().toString(),
		dateCreated: new Date().toISOString(),
	};
	tickets.push(newTicket);
	localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
	return newTicket;
}

export function updateTicket(id, updatedTicket) {
	const tickets = getTickets();
	const index = tickets.findIndex((t) => t.id === id);
	if (index !== -1) {
		tickets[index] = { ...tickets[index], ...updatedTicket };
		localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
		return tickets[index];
	}
	return null;
}

export function deleteTicket(id) {
	const tickets = getTickets();
	const filteredTickets = tickets.filter((t) => t.id !== id);
	localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTickets));
}
