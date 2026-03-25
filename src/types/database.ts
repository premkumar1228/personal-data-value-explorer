export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          created_at: string;
          updated_at: string;
          theme_preference: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
          theme_preference?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          created_at?: string;
          updated_at?: string;
          theme_preference?: string;
        };
      };
      data_categories: {
        Row: {
          id: string;
          name: string;
          description: string;
          icon: string;
          base_value: number;
          color: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          icon: string;
          base_value?: number;
          color: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          icon?: string;
          base_value?: number;
          color?: string;
          created_at?: string;
        };
      };
      user_data_selections: {
        Row: {
          id: string;
          user_id: string;
          category_id: string;
          is_enabled: boolean;
          volume_level: string;
          consent_given: boolean;
          monthly_value: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          category_id: string;
          is_enabled?: boolean;
          volume_level?: string;
          consent_given?: boolean;
          monthly_value?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          category_id?: string;
          is_enabled?: boolean;
          volume_level?: string;
          consent_given?: boolean;
          monthly_value?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      value_history: {
        Row: {
          id: string;
          user_id: string;
          total_monthly_value: number;
          total_yearly_value: number;
          categories_count: number;
          consent_count: number;
          recorded_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          total_monthly_value?: number;
          total_yearly_value?: number;
          categories_count?: number;
          consent_count?: number;
          recorded_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          total_monthly_value?: number;
          total_yearly_value?: number;
          categories_count?: number;
          consent_count?: number;
          recorded_at?: string;
        };
      };
    };
  };
}

export type DataCategory = Database['public']['Tables']['data_categories']['Row'];
export type UserDataSelection = Database['public']['Tables']['user_data_selections']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ValueHistory = Database['public']['Tables']['value_history']['Row'];
