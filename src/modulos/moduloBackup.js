export const buildBackupCollections = (collections, backupId) =>
  Object.entries(collections).map(([name, records]) => ({
    name: `${name}_${backupId}_BU`,
    documents: records.map((record) => {
      if (typeof record.id !== "string" || !record.id.trim()) {
        throw new Error(`El registro de ${name} no tiene un ID válido.`);
      }

      const { id, ...data } = record;
      return { id, data };
    }),
  }));
