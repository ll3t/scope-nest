export type LeadPayload = {
  name: string;
  phone: string;
  idea: string;
  budget: string;
  services: string[];
};

export type LeadField = keyof LeadPayload;

export type LeadErrors = Partial<Record<LeadField, string>>;
