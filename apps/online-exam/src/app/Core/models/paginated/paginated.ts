import { Metadata } from "../dashboard/metaData/metadata"

export interface Paginated<T> {
    data: T[]
    metadata: Metadata
}
