-- [PESSOA 1 - BANCO] Dados iniciais (pode rodar mais de uma vez)
INSERT INTO conteudos (id, titulo, texto, ordem) VALUES
 ('osmose','Osmose','Movimento de água através de uma membrana, do meio com menos soluto para o meio com mais soluto.',1),
 ('hipotonico','Meio hipotônico','Tem menos soluto que a célula. A água entra e a célula fica cheia.',2),
 ('isotonico','Meio isotônico','Tem a mesma concentração da célula. Entra e sai a mesma quantidade de água.',3),
 ('hipertonico','Meio hipertônico','Tem mais soluto que a célula. A água sai e a célula murcha.',4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO experimentos (id, nome, descricao, objetivo, materiais) VALUES
 ('osmose','Osmose com batata',
  'Observe como diferentes concentrações de sal influenciam uma célula vegetal.',
  'Observar como a concentração de uma solução influencia a passagem de água através da membrana das células da batata.',
  ARRAY['Batata','Água','Sal','Béqueres','Balança'])
ON CONFLICT (id) DO NOTHING;

INSERT INTO massas (experimento_id, sal, inicial, final) VALUES
 ('osmose',0,10.0,11.2),('osmose',5,10.0,10.3),('osmose',10,10.0,8.5)
ON CONFLICT DO NOTHING;

-- perguntas: apaga e recria para não duplicar
DELETE FROM perguntas WHERE experimento_id = 'osmose';
INSERT INTO perguntas (experimento_id, tipo, ordem, texto, opcoes, correta, explicacao) VALUES
 ('osmose','inicial',1,'O que é osmose?',
  ARRAY['Movimento de água através de uma membrana','Divisão celular','Produção de proteínas','Produção de energia'],0,
  'Osmose é a passagem de água por uma membrana semipermeável.'),
 ('osmose','inicial',2,'O que pode acontecer com uma célula vegetal colocada em uma solução muito concentrada em sal?',
  ARRAY['Pode perder água','Sempre aumenta de tamanho','Começa a realizar mitose','Não ocorre nenhuma alteração'],0,
  'Com muito sal fora da célula, a água tende a sair dela.'),
 ('osmose','inicial',3,'Uma solução com mais sal do que o interior da célula é chamada de:',
  ARRAY['Hipotônica','Isotônica','Hipertônica','Neutra'],2,
  'Hipertônica quer dizer "com mais soluto que a célula".'),
 ('osmose','final',1,'O que aconteceu com a batata colocada na solução com maior concentração de sal?',
  ARRAY['Ganhou muita água','Perdeu água','Não sofreu nenhuma alteração','Produziu novas células'],1,
  'Na amostra C, a massa caiu de 10,0 g para 8,5 g: a água saiu das células.'),
 ('osmose','final',2,'Por que a massa da batata aumentou na solução com pouca ou nenhuma concentração de sal?',
  ARRAY['Porque houve entrada de água nas células','Porque as células começaram a se dividir','Porque a batata produziu sal','Porque a membrana desapareceu'],0,
  'Na água pura, a água entra nas células e a massa aumenta.'),
 ('osmose','final',3,'Qual fenômeno foi estudado nesse experimento?',
  ARRAY['Mitose','Osmose','Fotossíntese','Respiração celular'],1,
  'O experimento mostrou o movimento da água pela membrana: osmose.');
