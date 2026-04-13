export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export type ContactField = keyof ContactInput;

export type ContactFieldErrors = Partial<Record<ContactField, string>>;

export type ContactRecord = ContactInput & {
  id: string;
  created_at: string;
};

export type ContactApiSuccess = {
  message: string;
};

export type ContactApiError = {
  error: string;
};
