-- SQLite | Dados fictícios usados para ilustrar relações de um para muitos.
WITH vendas(id, produto, pagamento) AS (
  VALUES
    (1, 'Janela', 'Pix'),
    (2, 'Janela', 'Pix'),
    (3, 'Espelho', 'Pix'),
    (4, 'Janela', 'Cartão'),
    (5, 'Espelho', 'Pix')
),
eventos(venda_id, status) AS (
  VALUES
    (1, 'pagamento confirmado'),
    (1, 'pagamento confirmado'),
    (1, 'nota emitida'),
    (2, 'pagamento confirmado'),
    (3, 'pagamento confirmado'),
    (4, 'pagamento confirmado'),
    (5, 'pagamento pendente')
)
SELECT v.produto, COUNT(*) AS vendas_confirmadas
FROM vendas AS v
WHERE v.pagamento = 'Pix'
  AND EXISTS (
    SELECT 1
    FROM eventos AS e
    WHERE e.venda_id = v.id AND e.status = 'pagamento confirmado'
  )
GROUP BY v.produto
ORDER BY vendas_confirmadas DESC, v.produto;
