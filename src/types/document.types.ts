export enum DocumentType {
  RC = 'RC',
  AI = 'AI',
  NIF = 'NIF',
  NIS = 'NIS',
  OTHER = 'OTHER',
}

export type CreateDocumentType = {
  document: string
  type: DocumentType
}

export type DocumentListEntity = {
  id: string
  name: string
  type: string
  path: string
}
