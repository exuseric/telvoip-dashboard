import { create } from "zustand";
import { clients } from "@/data/client";
import { Client } from "@/types";

// The dummy data we created earlier
const DUMMY_CLIENTS: Client[] = clients;

type ClientStoreState = {
  clients: Client[];
  selectedClient: Client | null;
};

type ClientStoreActions = {
  addClient: (client: Client) => void;
  setSelectedClient: (client: Client | null) => void;
  getClient: (id: Client["id"]) => void;
  updateClient: (email: string, updatedData: Partial<Client>) => void;
  removeClient: (email: string) => void;
};

type ClientStore = ClientStoreState & ClientStoreActions;

export const useClientStore = create<ClientStore>((set, get) => ({
  clients: DUMMY_CLIENTS,
  selectedClient: null,

  addClient: (newClient) => set((state) => ({ clients: [...state.clients, newClient] })),

  setSelectedClient: (client) => set({ selectedClient: client }),
  getClient: (id) => get().clients.find((client) => client.id === id),
  updateClient: (email, updatedData) =>
    set((state) => ({
      clients: state.clients.map((c) => (c.email === email ? { ...c, ...updatedData } : c)),
    })),

  removeClient: (email) =>
    set((state) => ({
      clients: state.clients.filter((c) => c.email !== email),
    })),
}));
