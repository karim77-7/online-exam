import { ApiResponse } from "../../api/api-response"
import { Paginated } from "../../paginated/paginated"

export interface IDiploma {
  
        id: string
        title: string
        description: string
        image: string
        immutable: boolean
        createdAt: string
        updatedAt: string
    
    
}
export type IDiplomasResponse = ApiResponse<Paginated<IDiploma>>;