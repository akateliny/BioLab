-- [PESSOA 1 - BANCO] Tabelas do BIOlab
CREATE TABLE IF NOT EXISTS conteudos (
  id     TEXT PRIMARY KEY,
  titulo TEXT NOT NULL,
  texto  TEXT NOT NULL,
  ordem  INT  NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experimentos (
  id        TEXT PRIMARY KEY,
  nome      TEXT NOT NULL,
  descricao TEXT NOT NULL,
  objetivo  TEXT NOT NULL,
  materiais TEXT[] NOT NULL
);

CREATE TABLE IF NOT EXISTS perguntas (
  id             SERIAL PRIMARY KEY,
  experimento_id TEXT NOT NULL REFERENCES experimentos(id),
  tipo           TEXT NOT NULL CHECK (tipo IN ('inicial', 'final')),
  ordem          INT  NOT NULL,
  texto          TEXT NOT NULL,
  opcoes         TEXT[] NOT NULL,
  correta        INT  NOT NULL,
  explicacao     TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS massas (
  experimento_id TEXT NOT NULL REFERENCES experimentos(id),
  sal            INT  NOT NULL,
  inicial        NUMERIC(4,1) NOT NULL,
  final          NUMERIC(4,1) NOT NULL,
  PRIMARY KEY (experimento_id, sal)
);
