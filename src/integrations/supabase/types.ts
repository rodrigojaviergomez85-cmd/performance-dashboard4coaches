export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      abs_incidencias: {
        Row: {
          applicable: number
          class_id: number
          coach: string | null
          coach_id: number | null
          creado: string
          fecha: string
          horario: string | null
          id: string
          level: string | null
          syllabus: string | null
        }
        ComputedFields: never
        Insert: {
          applicable?: number
          class_id: number
          coach?: string | null
          coach_id?: number | null
          creado?: string
          fecha: string
          horario?: string | null
          id?: string
          level?: string | null
          syllabus?: string | null
        }
        Update: {
          applicable?: number
          class_id?: number
          coach?: string | null
          coach_id?: number | null
          creado?: string
          fecha?: string
          horario?: string | null
          id?: string
          level?: string | null
          syllabus?: string | null
        }
        Relationships: []
      }
      auditoria: {
        Row: {
          accion: string
          actor_id: string | null
          creado: string
          detalle: NonNullable<Json>
          id: string
        }
        ComputedFields: never
        Insert: {
          accion: string
          actor_id?: string | null
          creado?: string
          detalle?: NonNullable<Json>
          id?: string
        }
        Update: {
          accion?: string
          actor_id?: string | null
          creado?: string
          detalle?: NonNullable<Json>
          id?: string
        }
        Relationships: []
      }
      coaches: {
        Row: {
          activo: boolean
          auth_user_id: string | null
          categoria: string | null
          coach_id: number
          coordinador: string | null
          creado: string
          email: string
          estado: string | null
          id: string
          id_coordinador: number | null
          nombre: string
          pais: string | null
          rol: string
          sucursal: string | null
          tenure: string | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          auth_user_id?: string | null
          categoria?: string | null
          coach_id: number
          coordinador?: string | null
          creado?: string
          email: string
          estado?: string | null
          id?: string
          id_coordinador?: number | null
          nombre: string
          pais?: string | null
          rol?: string
          sucursal?: string | null
          tenure?: string | null
        }
        Update: {
          activo?: boolean
          auth_user_id?: string | null
          categoria?: string | null
          coach_id?: number
          coordinador?: string | null
          creado?: string
          email?: string
          estado?: string | null
          id?: string
          id_coordinador?: number | null
          nombre?: string
          pais?: string | null
          rol?: string
          sucursal?: string | null
          tenure?: string | null
        }
        Relationships: []
      }
      csat_respuestas: {
        Row: {
          aplica_coach: string | null
          bist_comment: string | null
          bist_score: number | null
          categoria: string | null
          coach_aplica: string | null
          coach_asignado: string | null
          coach_comment: string | null
          coach_score: number | null
          comment_escalar: string | null
          coordinador: string | null
          creado: string
          csat_type: string | null
          curso: string | null
          diferenciador_coach: string | null
          evaluating_coach: string | null
          experiencia_comment: string | null
          experiencia_score: number | null
          horario: string | null
          id: string
          idcontrol: number | null
          inscritos: number | null
          instalaciones_comment: string | null
          instalaciones_score: number | null
          linea_negocio: string | null
          nivel: string | null
          pais: string | null
          period_month: string
          razon_escalar: string | null
          razon_no_aplica: string | null
          salon: string | null
          student_id: number | null
          sub_categoria: string | null
          submitted_at: string | null
          sucursal: string | null
          teacher_id: number | null
          tenure: string | null
          tenure_aplica: string | null
          token: string | null
          trainee_name: string | null
        }
        ComputedFields: never
        Insert: {
          aplica_coach?: string | null
          bist_comment?: string | null
          bist_score?: number | null
          categoria?: string | null
          coach_aplica?: string | null
          coach_asignado?: string | null
          coach_comment?: string | null
          coach_score?: number | null
          comment_escalar?: string | null
          coordinador?: string | null
          creado?: string
          csat_type?: string | null
          curso?: string | null
          diferenciador_coach?: string | null
          evaluating_coach?: string | null
          experiencia_comment?: string | null
          experiencia_score?: number | null
          horario?: string | null
          id?: string
          idcontrol?: number | null
          inscritos?: number | null
          instalaciones_comment?: string | null
          instalaciones_score?: number | null
          linea_negocio?: string | null
          nivel?: string | null
          pais?: string | null
          period_month: string
          razon_escalar?: string | null
          razon_no_aplica?: string | null
          salon?: string | null
          student_id?: number | null
          sub_categoria?: string | null
          submitted_at?: string | null
          sucursal?: string | null
          teacher_id?: number | null
          tenure?: string | null
          tenure_aplica?: string | null
          token?: string | null
          trainee_name?: string | null
        }
        Update: {
          aplica_coach?: string | null
          bist_comment?: string | null
          bist_score?: number | null
          categoria?: string | null
          coach_aplica?: string | null
          coach_asignado?: string | null
          coach_comment?: string | null
          coach_score?: number | null
          comment_escalar?: string | null
          coordinador?: string | null
          creado?: string
          csat_type?: string | null
          curso?: string | null
          diferenciador_coach?: string | null
          evaluating_coach?: string | null
          experiencia_comment?: string | null
          experiencia_score?: number | null
          horario?: string | null
          id?: string
          idcontrol?: number | null
          inscritos?: number | null
          instalaciones_comment?: string | null
          instalaciones_score?: number | null
          linea_negocio?: string | null
          nivel?: string | null
          pais?: string | null
          period_month?: string
          razon_escalar?: string | null
          razon_no_aplica?: string | null
          salon?: string | null
          student_id?: number | null
          sub_categoria?: string | null
          submitted_at?: string | null
          sucursal?: string | null
          teacher_id?: number | null
          tenure?: string | null
          tenure_aplica?: string | null
          token?: string | null
          trainee_name?: string | null
        }
        Relationships: []
      }
      dsat_evals: {
        Row: {
          applicable: number
          class_id: number | null
          coach_comment: string | null
          coach_score: number | null
          creado: string
          experience_comment: string | null
          id: string
          level: string | null
          period_month: string | null
          razon_no_cuenta: string | null
          schedule: string | null
          status: string | null
          syllabus: string | null
          teacher_id: number | null
          teacher_name: string | null
          token: string
        }
        ComputedFields: never
        Insert: {
          applicable?: number
          class_id?: number | null
          coach_comment?: string | null
          coach_score?: number | null
          creado?: string
          experience_comment?: string | null
          id?: string
          level?: string | null
          period_month?: string | null
          razon_no_cuenta?: string | null
          schedule?: string | null
          status?: string | null
          syllabus?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
          token: string
        }
        Update: {
          applicable?: number
          class_id?: number | null
          coach_comment?: string | null
          coach_score?: number | null
          creado?: string
          experience_comment?: string | null
          id?: string
          level?: string | null
          period_month?: string | null
          razon_no_cuenta?: string | null
          schedule?: string | null
          status?: string | null
          syllabus?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
          token?: string
        }
        Relationships: []
      }
      encuestas: {
        Row: {
          coach_id: number
          comentario: string | null
          creado: string
          curso: string | null
          id: string
          origen: string | null
          periodo: string
          primera_semana: boolean
          score: number
        }
        ComputedFields: never
        Insert: {
          coach_id: number
          comentario?: string | null
          creado?: string
          curso?: string | null
          id?: string
          origen?: string | null
          periodo: string
          primera_semana?: boolean
          score: number
        }
        Update: {
          coach_id?: number
          comentario?: string | null
          creado?: string
          curso?: string | null
          id?: string
          origen?: string | null
          periodo?: string
          primera_semana?: boolean
          score?: number
        }
        Relationships: []
      }
      hires: {
        Row: {
          categoria: string | null
          coach: string | null
          coach_id: number
          country: string | null
          creado: string
          es_2m: boolean
          fecha_reportado: string | null
          id: string
          location: string | null
          meta: number | null
          period_month: string
          student: string | null
          student_id: number | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          categoria?: string | null
          coach?: string | null
          coach_id: number
          country?: string | null
          creado?: string
          es_2m?: boolean
          fecha_reportado?: string | null
          id?: string
          location?: string | null
          meta?: number | null
          period_month: string
          student?: string | null
          student_id?: number | null
          tipo: string
        }
        Update: {
          categoria?: string | null
          coach?: string | null
          coach_id?: number
          country?: string | null
          creado?: string
          es_2m?: boolean
          fecha_reportado?: string | null
          id?: string
          location?: string | null
          meta?: number | null
          period_month?: string
          student?: string | null
          student_id?: number | null
          tipo?: string
        }
        Relationships: []
      }
      incidencias: {
        Row: {
          anio: number | null
          applicable: number
          coach_asignado: string | null
          coach_cubre: string | null
          coach_id: number | null
          coordinador: string | null
          creado: string
          curso: string | null
          fecha: string
          fecha_ingreso: string | null
          fecha_modificacion: string | null
          horarios: string | null
          horas_asignadas: number | null
          id: string
          mes: string | null
          motivo: string | null
          notas: string | null
          otros_motivos: string | null
          otros_motivos_2: string | null
          pais: string | null
          sucursal: string | null
          tipo: string | null
          week: number | null
          whodidit: string | null
        }
        ComputedFields: never
        Insert: {
          anio?: number | null
          applicable?: number
          coach_asignado?: string | null
          coach_cubre?: string | null
          coach_id?: number | null
          coordinador?: string | null
          creado?: string
          curso?: string | null
          fecha: string
          fecha_ingreso?: string | null
          fecha_modificacion?: string | null
          horarios?: string | null
          horas_asignadas?: number | null
          id?: string
          mes?: string | null
          motivo?: string | null
          notas?: string | null
          otros_motivos?: string | null
          otros_motivos_2?: string | null
          pais?: string | null
          sucursal?: string | null
          tipo?: string | null
          week?: number | null
          whodidit?: string | null
        }
        Update: {
          anio?: number | null
          applicable?: number
          coach_asignado?: string | null
          coach_cubre?: string | null
          coach_id?: number | null
          coordinador?: string | null
          creado?: string
          curso?: string | null
          fecha?: string
          fecha_ingreso?: string | null
          fecha_modificacion?: string | null
          horarios?: string | null
          horas_asignadas?: number | null
          id?: string
          mes?: string | null
          motivo?: string | null
          notas?: string | null
          otros_motivos?: string | null
          otros_motivos_2?: string | null
          pais?: string | null
          sucursal?: string | null
          tipo?: string | null
          week?: number | null
          whodidit?: string | null
        }
        Relationships: []
      }
      lateness: {
        Row: {
          coordinator: string | null
          creado: string
          fecha: string
          id: string
          late_count: number
          senior: string | null
          teacher_id: number | null
          teacher_name: string | null
        }
        ComputedFields: never
        Insert: {
          coordinator?: string | null
          creado?: string
          fecha: string
          id?: string
          late_count?: number
          senior?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
        }
        Update: {
          coordinator?: string | null
          creado?: string
          fecha?: string
          id?: string
          late_count?: number
          senior?: string | null
          teacher_id?: number | null
          teacher_name?: string | null
        }
        Relationships: []
      }
      materiales_mejora: {
        Row: {
          creado: string
          descripcion: string | null
          id: string
          mes: string
          mime: string | null
          nombre_archivo: string
          ruta: string
          subido_por: string | null
          tamano: number | null
          tipo: string
          titulo: string
        }
        ComputedFields: never
        Insert: {
          creado?: string
          descripcion?: string | null
          id?: string
          mes: string
          mime?: string | null
          nombre_archivo: string
          ruta: string
          subido_por?: string | null
          tamano?: number | null
          tipo?: string
          titulo: string
        }
        Update: {
          creado?: string
          descripcion?: string | null
          id?: string
          mes?: string
          mime?: string | null
          nombre_archivo?: string
          ruta?: string
          subido_por?: string | null
          tamano?: number | null
          tipo?: string
          titulo?: string
        }
        Relationships: []
      }
      nl_evals: {
        Row: {
          class_id: number
          coach: string | null
          coach_id: number | null
          creado: string
          evaluator: string | null
          fecha: string
          horario: string | null
          id: string
          level: string | null
          resultado: string | null
          student: string | null
          student_id: number | null
          syllabus: string | null
        }
        ComputedFields: never
        Insert: {
          class_id: number
          coach?: string | null
          coach_id?: number | null
          creado?: string
          evaluator?: string | null
          fecha: string
          horario?: string | null
          id?: string
          level?: string | null
          resultado?: string | null
          student?: string | null
          student_id?: number | null
          syllabus?: string | null
        }
        Update: {
          class_id?: number
          coach?: string | null
          coach_id?: number | null
          creado?: string
          evaluator?: string | null
          fecha?: string
          horario?: string | null
          id?: string
          level?: string | null
          resultado?: string | null
          student?: string | null
          student_id?: number | null
          syllabus?: string | null
        }
        Relationships: []
      }
      otp_intentos: {
        Row: {
          creado: string
          email: string
          id: string
        }
        ComputedFields: never
        Insert: {
          creado?: string
          email: string
          id?: string
        }
        Update: {
          creado?: string
          email?: string
          id?: string
        }
        Relationships: []
      }
      parametros: {
        Row: {
          id: boolean
          min_encuestas: number
          trimestre_activo: string | null
          umbral_great: number
          umbral_superstar: number
        }
        ComputedFields: never
        Insert: {
          id?: boolean
          min_encuestas?: number
          trimestre_activo?: string | null
          umbral_great?: number
          umbral_superstar?: number
        }
        Update: {
          id?: boolean
          min_encuestas?: number
          trimestre_activo?: string | null
          umbral_great?: number
          umbral_superstar?: number
        }
        Relationships: []
      }
      qa_evals: {
        Row: {
          applicable: number
          clase: string | null
          clase_date: string | null
          coach: string | null
          coach_id: number | null
          comments: string | null
          creado: string
          eval_by: string | null
          eval_id: number
          id: string
          level: string | null
          schedule: string | null
          score: number | null
          syllabus: string | null
          week: number | null
        }
        ComputedFields: never
        Insert: {
          applicable?: number
          clase?: string | null
          clase_date?: string | null
          coach?: string | null
          coach_id?: number | null
          comments?: string | null
          creado?: string
          eval_by?: string | null
          eval_id: number
          id?: string
          level?: string | null
          schedule?: string | null
          score?: number | null
          syllabus?: string | null
          week?: number | null
        }
        Update: {
          applicable?: number
          clase?: string | null
          clase_date?: string | null
          coach?: string | null
          coach_id?: number | null
          comments?: string | null
          creado?: string
          eval_by?: string | null
          eval_id?: number
          id?: string
          level?: string | null
          schedule?: string | null
          score?: number | null
          syllabus?: string | null
          week?: number | null
        }
        Relationships: []
      }
      qa_evaluaciones: {
        Row: {
          applicable: number
          area_mejora: string | null
          clave: string | null
          coach: string | null
          coach_id: number | null
          comentario: string | null
          creado: string
          evaluating_time: number | null
          fecha_ingresado: string | null
          fecha_monitoreo: string
          feedback_type: string | null
          gerente: string | null
          gerente2: string | null
          horario: string | null
          id: string
          level: string | null
          month: string | null
          nota_final: number | null
          nota_suc: number | null
          pais: string | null
          quality_type: string | null
          sucursal: string | null
          type_monitoreo: string | null
          type_qa: string | null
          week: string | null
        }
        ComputedFields: never
        Insert: {
          applicable?: number
          area_mejora?: string | null
          clave?: string | null
          coach?: string | null
          coach_id?: number | null
          comentario?: string | null
          creado?: string
          evaluating_time?: number | null
          fecha_ingresado?: string | null
          fecha_monitoreo: string
          feedback_type?: string | null
          gerente?: string | null
          gerente2?: string | null
          horario?: string | null
          id?: string
          level?: string | null
          month?: string | null
          nota_final?: number | null
          nota_suc?: number | null
          pais?: string | null
          quality_type?: string | null
          sucursal?: string | null
          type_monitoreo?: string | null
          type_qa?: string | null
          week?: string | null
        }
        Update: {
          applicable?: number
          area_mejora?: string | null
          clave?: string | null
          coach?: string | null
          coach_id?: number | null
          comentario?: string | null
          creado?: string
          evaluating_time?: number | null
          fecha_ingresado?: string | null
          fecha_monitoreo?: string
          feedback_type?: string | null
          gerente?: string | null
          gerente2?: string | null
          horario?: string | null
          id?: string
          level?: string | null
          month?: string | null
          nota_final?: number | null
          nota_suc?: number | null
          pais?: string | null
          quality_type?: string | null
          sucursal?: string | null
          type_monitoreo?: string | null
          type_qa?: string | null
          week?: string | null
        }
        Relationships: []
      }
      qa_periods: {
        Row: {
          created_at: string
          end_date: string
          id: string
          is_active: boolean
          label: string
          month: number
          start_date: string
          updated_at: string
          year: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          is_active?: boolean
          label: string
          month: number
          start_date: string
          updated_at?: string
          year: number
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          is_active?: boolean
          label?: string
          month?: number
          start_date?: string
          updated_at?: string
          year?: number
        }
        Relationships: []
      }
      retencion: {
        Row: {
          active_students: number | null
          category: string | null
          clases: Json | null
          clv: number | null
          coach: string | null
          coach_id: number
          country: string | null
          creado: string
          do_count: number | null
          do_pct: number | null
          fc_do: number | null
          fc_do_pct: number | null
          id: string
          niveles: Json | null
          period_month: string
          retention_pct: number | null
          sucursal: string | null
        }
        ComputedFields: never
        Insert: {
          active_students?: number | null
          category?: string | null
          clases?: Json | null
          clv?: number | null
          coach?: string | null
          coach_id: number
          country?: string | null
          creado?: string
          do_count?: number | null
          do_pct?: number | null
          fc_do?: number | null
          fc_do_pct?: number | null
          id?: string
          niveles?: Json | null
          period_month: string
          retention_pct?: number | null
          sucursal?: string | null
        }
        Update: {
          active_students?: number | null
          category?: string | null
          clases?: Json | null
          clv?: number | null
          coach?: string | null
          coach_id?: number
          country?: string | null
          creado?: string
          do_count?: number | null
          do_pct?: number | null
          fc_do?: number | null
          fc_do_pct?: number | null
          id?: string
          niveles?: Json | null
          period_month?: string
          retention_pct?: number | null
          sucursal?: string | null
        }
        Relationships: []
      }
      revisiones: {
        Row: {
          actualizado: string
          cuenta: boolean
          encuesta_id: string
          motivo: string | null
          revisor_id: string | null
        }
        ComputedFields: never
        Insert: {
          actualizado?: string
          cuenta?: boolean
          encuesta_id: string
          motivo?: string | null
          revisor_id?: string | null
        }
        Update: {
          actualizado?: string
          cuenta?: boolean
          encuesta_id?: string
          motivo?: string | null
          revisor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "revisiones_encuesta_id_fkey"
            columns: ["encuesta_id"]
            isOneToOne: true
            referencedRelation: "encuestas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "revisiones_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "coaches"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      cargar_academico: {
        Args: {
          _actor: string
          _desde: string
          _filas: Json
          _hasta: string
          _reemplazar: boolean
          _tabla: string
        }
        Returns: Json
      }
      registrar_intento_otp: {
        Args: { _email: string; _limite: number }
        Returns: boolean
      }
      sincronizar_coaches: {
        Args: { _actor: string; _desactivar: boolean; _filas: Json }
        Returns: Json
      }
      tiene_rol: { Args: { _roles: string[] }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
