import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('pt', 'en', 'fr', 'it', 'de', 'es');
  CREATE TYPE "public"."enum_servicos_icone" AS ENUM('mochila', 'encomenda', 'aviao', 'coracao', 'mapa', 'escola', 'pasta', 'tomada', 'carro');
  CREATE TYPE "public"."enum_testemunhos_lingua" AS ENUM('pt', 'en', 'fr', 'it', 'de', 'es', 'outra');
  CREATE TYPE "public"."enum_pedidos_contacto_estado" AS ENUM('novo', 'respondido', 'fechado');
  CREATE TYPE "public"."enum_pedidos_contacto_lingua" AS ENUM('pt', 'en', 'fr', 'it', 'de', 'es');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editora');
  CREATE TYPE "public"."enum_definicoes_linguas_faladas" AS ENUM('pt', 'en', 'fr', 'it', 'es');
  CREATE TABLE "servicos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"icone" "enum_servicos_icone" DEFAULT 'carro' NOT NULL,
  	"foto_principal_id" integer,
  	"ordem" numeric DEFAULT 10 NOT NULL,
  	"destaque" boolean DEFAULT false,
  	"revisto" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "servicos_locales" (
  	"titulo" varchar NOT NULL,
  	"slug" varchar,
  	"resumo" varchar NOT NULL,
  	"texto" jsonb,
  	"mensagem_whatsapp" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "fotos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"servico_id" integer,
  	"destaque" boolean DEFAULT false,
  	"data" timestamp(3) with time zone,
  	"credito" varchar,
  	"foto_real" boolean DEFAULT false NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_miniatura_url" varchar,
  	"sizes_miniatura_width" numeric,
  	"sizes_miniatura_height" numeric,
  	"sizes_miniatura_mime_type" varchar,
  	"sizes_miniatura_filesize" numeric,
  	"sizes_miniatura_filename" varchar,
  	"sizes_cartao_url" varchar,
  	"sizes_cartao_width" numeric,
  	"sizes_cartao_height" numeric,
  	"sizes_cartao_mime_type" varchar,
  	"sizes_cartao_filesize" numeric,
  	"sizes_cartao_filename" varchar,
  	"sizes_grande_url" varchar,
  	"sizes_grande_width" numeric,
  	"sizes_grande_height" numeric,
  	"sizes_grande_mime_type" varchar,
  	"sizes_grande_filesize" numeric,
  	"sizes_grande_filename" varchar,
  	"sizes_grande_avif_url" varchar,
  	"sizes_grande_avif_width" numeric,
  	"sizes_grande_avif_height" numeric,
  	"sizes_grande_avif_mime_type" varchar,
  	"sizes_grande_avif_filesize" numeric,
  	"sizes_grande_avif_filename" varchar
  );
  
  CREATE TABLE "fotos_locales" (
  	"alt" varchar,
  	"legenda" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "testemunhos" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"nome" varchar NOT NULL,
  	"texto" varchar NOT NULL,
  	"lingua" "enum_testemunhos_lingua" DEFAULT 'pt' NOT NULL,
  	"data" timestamp(3) with time zone NOT NULL,
  	"origem" varchar,
  	"autorizado" boolean DEFAULT false,
  	"nome_publico" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tarifas" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"servico_id" integer NOT NULL,
  	"preco_a_partir_de" numeric NOT NULL,
  	"ordem" numeric DEFAULT 10,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tarifas_locales" (
  	"origem" varchar NOT NULL,
  	"destino" varchar NOT NULL,
  	"notas" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pedidos_contacto" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"estado" "enum_pedidos_contacto_estado" DEFAULT 'novo' NOT NULL,
  	"nome" varchar NOT NULL,
  	"telefone" varchar,
  	"email" varchar,
  	"servico_id" integer,
  	"data_pretendida" varchar,
  	"hora_pretendida" varchar,
  	"origem" varchar,
  	"destino" varchar,
  	"passageiros" numeric,
  	"cadeira_rodas" boolean,
  	"mensagem" varchar,
  	"lingua" "enum_pedidos_contacto_lingua",
  	"consentimento" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'editora',
  	"totp_secret" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "totp_attempts" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"attempts" numeric DEFAULT 0 NOT NULL,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"servicos_id" integer,
  	"fotos_id" integer,
  	"testemunhos_id" integer,
  	"tarifas_id" integer,
  	"pedidos_contacto_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "definicoes_linguas_faladas" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_definicoes_linguas_faladas",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "definicoes" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"telefone" varchar DEFAULT '926 045 402' NOT NULL,
  	"telefone_internacional" varchar DEFAULT '+351926045402' NOT NULL,
  	"whatsapp" varchar DEFAULT '351926045402' NOT NULL,
  	"email" varchar DEFAULT 'booking@taxiaraujo.com' NOT NULL,
  	"sobre_nos_foto_id" integer,
  	"facebook_avaliacao_percentagem" numeric,
  	"facebook_avaliacao_total" numeric,
  	"facebook_avaliacao_verificado_em" timestamp(3) with time zone,
  	"redes_facebook" varchar,
  	"redes_instagram" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "definicoes_locales" (
  	"horario" varchar,
  	"morada" varchar DEFAULT 'Viana do Castelo, Portugal' NOT NULL,
  	"sobre_nos_titulo" varchar,
  	"sobre_nos_texto" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "frota_veiculos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"modelo" varchar NOT NULL,
  	"lugares" numeric
  );
  
  CREATE TABLE "frota_numeros" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"valor" varchar NOT NULL,
  	"fonte" varchar NOT NULL,
  	"data_fonte" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "frota_numeros_locales" (
  	"rotulo" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "frota" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"veiculos_eletricos" numeric,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "servicos" ADD CONSTRAINT "servicos_foto_principal_id_fotos_id_fk" FOREIGN KEY ("foto_principal_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "servicos_locales" ADD CONSTRAINT "servicos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."servicos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fotos" ADD CONSTRAINT "fotos_servico_id_servicos_id_fk" FOREIGN KEY ("servico_id") REFERENCES "public"."servicos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "fotos_locales" ADD CONSTRAINT "fotos_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tarifas" ADD CONSTRAINT "tarifas_servico_id_servicos_id_fk" FOREIGN KEY ("servico_id") REFERENCES "public"."servicos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "tarifas_locales" ADD CONSTRAINT "tarifas_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tarifas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pedidos_contacto" ADD CONSTRAINT "pedidos_contacto_servico_id_servicos_id_fk" FOREIGN KEY ("servico_id") REFERENCES "public"."servicos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_servicos_fk" FOREIGN KEY ("servicos_id") REFERENCES "public"."servicos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_fotos_fk" FOREIGN KEY ("fotos_id") REFERENCES "public"."fotos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testemunhos_fk" FOREIGN KEY ("testemunhos_id") REFERENCES "public"."testemunhos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tarifas_fk" FOREIGN KEY ("tarifas_id") REFERENCES "public"."tarifas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pedidos_contacto_fk" FOREIGN KEY ("pedidos_contacto_id") REFERENCES "public"."pedidos_contacto"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "definicoes_linguas_faladas" ADD CONSTRAINT "definicoes_linguas_faladas_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."definicoes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "definicoes" ADD CONSTRAINT "definicoes_sobre_nos_foto_id_fotos_id_fk" FOREIGN KEY ("sobre_nos_foto_id") REFERENCES "public"."fotos"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "definicoes_locales" ADD CONSTRAINT "definicoes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."definicoes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "frota_veiculos" ADD CONSTRAINT "frota_veiculos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."frota"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "frota_numeros" ADD CONSTRAINT "frota_numeros_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."frota"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "frota_numeros_locales" ADD CONSTRAINT "frota_numeros_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."frota_numeros"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "servicos_foto_principal_idx" ON "servicos" USING btree ("foto_principal_id");
  CREATE INDEX "servicos_updated_at_idx" ON "servicos" USING btree ("updated_at");
  CREATE INDEX "servicos_created_at_idx" ON "servicos" USING btree ("created_at");
  CREATE INDEX "servicos_slug_idx" ON "servicos_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "servicos_locales_locale_parent_id_unique" ON "servicos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "servicos_locales_parent_id_idx" ON "servicos_locales" USING btree ("_parent_id");
  CREATE INDEX "fotos_servico_idx" ON "fotos" USING btree ("servico_id");
  CREATE INDEX "fotos_updated_at_idx" ON "fotos" USING btree ("updated_at");
  CREATE INDEX "fotos_created_at_idx" ON "fotos" USING btree ("created_at");
  CREATE UNIQUE INDEX "fotos_filename_idx" ON "fotos" USING btree ("filename");
  CREATE INDEX "fotos_sizes_miniatura_sizes_miniatura_filename_idx" ON "fotos" USING btree ("sizes_miniatura_filename");
  CREATE INDEX "fotos_sizes_cartao_sizes_cartao_filename_idx" ON "fotos" USING btree ("sizes_cartao_filename");
  CREATE INDEX "fotos_sizes_grande_sizes_grande_filename_idx" ON "fotos" USING btree ("sizes_grande_filename");
  CREATE INDEX "fotos_sizes_grande_avif_sizes_grande_avif_filename_idx" ON "fotos" USING btree ("sizes_grande_avif_filename");
  CREATE UNIQUE INDEX "fotos_locales_locale_parent_id_unique" ON "fotos_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "fotos_locales_parent_id_idx" ON "fotos_locales" USING btree ("_parent_id");
  CREATE INDEX "testemunhos_updated_at_idx" ON "testemunhos" USING btree ("updated_at");
  CREATE INDEX "testemunhos_created_at_idx" ON "testemunhos" USING btree ("created_at");
  CREATE INDEX "tarifas_servico_idx" ON "tarifas" USING btree ("servico_id");
  CREATE INDEX "tarifas_updated_at_idx" ON "tarifas" USING btree ("updated_at");
  CREATE INDEX "tarifas_created_at_idx" ON "tarifas" USING btree ("created_at");
  CREATE UNIQUE INDEX "tarifas_locales_locale_parent_id_unique" ON "tarifas_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "tarifas_locales_parent_id_idx" ON "tarifas_locales" USING btree ("_parent_id");
  CREATE INDEX "pedidos_contacto_servico_idx" ON "pedidos_contacto" USING btree ("servico_id");
  CREATE INDEX "pedidos_contacto_updated_at_idx" ON "pedidos_contacto" USING btree ("updated_at");
  CREATE INDEX "pedidos_contacto_created_at_idx" ON "pedidos_contacto" USING btree ("created_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_servicos_id_idx" ON "payload_locked_documents_rels" USING btree ("servicos_id");
  CREATE INDEX "payload_locked_documents_rels_fotos_id_idx" ON "payload_locked_documents_rels" USING btree ("fotos_id");
  CREATE INDEX "payload_locked_documents_rels_testemunhos_id_idx" ON "payload_locked_documents_rels" USING btree ("testemunhos_id");
  CREATE INDEX "payload_locked_documents_rels_tarifas_id_idx" ON "payload_locked_documents_rels" USING btree ("tarifas_id");
  CREATE INDEX "payload_locked_documents_rels_pedidos_contacto_id_idx" ON "payload_locked_documents_rels" USING btree ("pedidos_contacto_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "definicoes_linguas_faladas_order_idx" ON "definicoes_linguas_faladas" USING btree ("order");
  CREATE INDEX "definicoes_linguas_faladas_parent_idx" ON "definicoes_linguas_faladas" USING btree ("parent_id");
  CREATE INDEX "definicoes_sobre_nos_sobre_nos_foto_idx" ON "definicoes" USING btree ("sobre_nos_foto_id");
  CREATE UNIQUE INDEX "definicoes_locales_locale_parent_id_unique" ON "definicoes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "definicoes_locales_parent_id_idx" ON "definicoes_locales" USING btree ("_parent_id");
  CREATE INDEX "frota_veiculos_order_idx" ON "frota_veiculos" USING btree ("_order");
  CREATE INDEX "frota_veiculos_parent_id_idx" ON "frota_veiculos" USING btree ("_parent_id");
  CREATE INDEX "frota_numeros_order_idx" ON "frota_numeros" USING btree ("_order");
  CREATE INDEX "frota_numeros_parent_id_idx" ON "frota_numeros" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "frota_numeros_locales_locale_parent_id_unique" ON "frota_numeros_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "frota_numeros_locales_parent_id_idx" ON "frota_numeros_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "servicos" CASCADE;
  DROP TABLE "servicos_locales" CASCADE;
  DROP TABLE "fotos" CASCADE;
  DROP TABLE "fotos_locales" CASCADE;
  DROP TABLE "testemunhos" CASCADE;
  DROP TABLE "tarifas" CASCADE;
  DROP TABLE "tarifas_locales" CASCADE;
  DROP TABLE "pedidos_contacto" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "totp_attempts" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "definicoes_linguas_faladas" CASCADE;
  DROP TABLE "definicoes" CASCADE;
  DROP TABLE "definicoes_locales" CASCADE;
  DROP TABLE "frota_veiculos" CASCADE;
  DROP TABLE "frota_numeros" CASCADE;
  DROP TABLE "frota_numeros_locales" CASCADE;
  DROP TABLE "frota" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_servicos_icone";
  DROP TYPE "public"."enum_testemunhos_lingua";
  DROP TYPE "public"."enum_pedidos_contacto_estado";
  DROP TYPE "public"."enum_pedidos_contacto_lingua";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_definicoes_linguas_faladas";`)
}
