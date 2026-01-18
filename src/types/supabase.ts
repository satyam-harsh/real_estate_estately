export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string | null
                    full_name: string | null
                    avatar_url: string | null
                    role: 'user' | 'owner' | 'admin'
                    created_at: string
                }
                Insert: {
                    id: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'user' | 'owner' | 'admin'
                    created_at?: string
                }
                Update: {
                    id?: string
                    email?: string | null
                    full_name?: string | null
                    avatar_url?: string | null
                    role?: 'user' | 'owner' | 'admin'
                    created_at?: string
                }
            }
            properties: {
                Row: {
                    id: string
                    owner_id: string
                    title: string
                    description: string | null
                    price: number
                    location: string
                    address: string | null
                    bedrooms: number | null
                    bathrooms: number | null
                    sqft: number | null
                    images: string[] | null
                    features: string[] | null
                    status: 'available' | 'sold' | 'rented'
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    owner_id: string
                    title: string
                    description?: string | null
                    price: number
                    location: string
                    address?: string | null
                    bedrooms?: number | null
                    bathrooms?: number | null
                    sqft?: number | null
                    images?: string[] | null
                    features?: string[] | null
                    status?: 'available' | 'sold' | 'rented'
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    owner_id?: string
                    title?: string
                    description?: string | null
                    price?: number
                    location?: string
                    address?: string | null
                    bedrooms?: number | null
                    bathrooms?: number | null
                    sqft?: number | null
                    images?: string[] | null
                    features?: string[] | null
                    status?: 'available' | 'sold' | 'rented'
                    created_at?: string
                    updated_at?: string
                }
            }
            inquiries: {
                Row: {
                    id: string
                    property_id: string | null
                    user_id: string | null
                    name: string
                    email: string | null
                    phone: string | null
                    message: string | null
                    status: 'pending' | 'replied' | 'closed'
                    created_at: string
                }
                Insert: {
                    id?: string
                    property_id?: string | null
                    user_id?: string | null
                    name: string
                    email?: string | null
                    phone?: string | null
                    message?: string | null
                    status?: 'pending' | 'replied' | 'closed'
                    created_at?: string
                }
                Update: {
                    id?: string
                    property_id?: string | null
                    user_id?: string | null
                    name?: string
                    email?: string | null
                    phone?: string | null
                    message?: string | null
                    status?: 'pending' | 'replied' | 'closed'
                    created_at?: string
                }
            }
        }
    }
}
