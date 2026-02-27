// API endpoint helpers for interpreter resources
export const interpreterApi = {
  list: () => "/interpreters", // Get all interpreters
  one: (id) => `/interpreters/${id}`, // Get a single interpreter by ID
  create: () => "/interpreters", // Create a new interpreter
  update: (id) => `/interpreters/${id}`, // Update an interpreter by ID
  remove: (id) => `/interpreters/${id}`, // Delete an interpreter by ID
};
