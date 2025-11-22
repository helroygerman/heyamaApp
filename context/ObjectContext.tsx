// context/ObjectContext.tsx
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { SOCKET_URL } from '../constants/Config';
import { 
  getObjects, 
  createObject as apiCreateObject, 
  deleteObject as apiDeleteObject 
} from '../api/objects';
import { ApiObject, ObjectContextType } from '../types';

const ObjectContext = createContext<ObjectContextType | undefined>(undefined);

export const ObjectProvider = ({ children }: { children: ReactNode }) => {
  const [objects, setObjects] = useState<ApiObject[]>([]);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const fetchObjects = async () => {
    try {
      setLoading(true);
      const response = await getObjects();
      setObjects(response.data);
    } catch (error) {
      console.error("Erreur chargement:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchObjects();
    
    // Connexion Socket
    const socket = io(SOCKET_URL);

    socket.on('objectCreated', (newObject: ApiObject) => {
      setNotification(`Nouveau : ${newObject.title}`);
      setObjects((prev) => [newObject, ...prev]);
      
      // Cacher la notif après 3 sec
      setTimeout(() => setNotification(null), 3000);
    });

    return () => { socket.disconnect(); };
  }, []);

  const deleteObject = async (id: string) => {
    try {
      await apiDeleteObject(id);
      setObjects((prev) => prev.filter((o) => o._id !== id));
    } catch (error) {
      console.error("Erreur suppression:", error);
      throw error;
    }
  };

  const createObject = async (formData: FormData) => {
    try {
      setLoading(true);
      console.log('🚀 Création objet via API...');
      
      await apiCreateObject(formData);
      
      console.log('✅ Objet créé avec succès');
      // Le socket gère l'ajout à la liste
      
    } catch (error: any) {
      console.error('❌ Erreur création:', error);
      
      // Extraire le message d'erreur
      const errorMessage = error?.response?.data?.message 
        || error?.response?.data 
        || error?.message 
        || 'Erreur inconnue';
      
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ObjectContext.Provider value={{ 
      objects, 
      loading, 
      notification, 
      refresh: fetchObjects, 
      deleteObject, 
      createObject 
    }}>
      {children}
    </ObjectContext.Provider>
  );
};

export const useObjects = () => {
  const context = useContext(ObjectContext);
  if (!context) throw new Error("useObjects doit être utilisé dans un ObjectProvider");
  return context;
};