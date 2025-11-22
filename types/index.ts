export interface ApiObject {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  createdAt: string;
}

export interface ObjectContextType {
  objects: ApiObject[];
  loading: boolean;
  notification: string | null;
  refresh: () => Promise<void>;
  deleteObject: (id: string) => Promise<void>;
  createObject: (formData: FormData) => Promise<void>;
}