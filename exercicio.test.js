// Importa a função que vamos testar
import {aplicarDesconto} from "../bentao_lanches/src/utils/carrinho";
import {contarItens} from "../bentao_lanches/src/utils/carrinho";
import {adicionarItem} from "../bentao_lanches/src/utils/carrinho";

// Agrupa testes relacionados ao carrinho
describe("Exemplo de Teste de Carrinho", () => {

  // ================================
  // Setup: cenário de teste
  // ================================
  // Aqui definimos o carrinho inicial
  const carrinhoBase = [
    { nome: "X-Burger", preco: 10 },
    { nome: "Batata Frita", preco: 5 },
  ];

  // ================================
  // Teste único: calcular total
  // ================================
  test("Deve calcular o total de um carrinho simples", () => {
    // Ação: chama a função que estamos testando
    const total = calcularTotal(carrinhoBase);

    // Verificação: compara resultado obtido com o esperado
    expect(total).toBe(15); // 10 + 5 = 15
  });

  // ================================
  // Teste único: calcular total
  // ================================
  test("Deve calcular o total de um carrinho simples", () => {
    // Ação: chama a função que estamos testando
    const total = calcularTotal(carrinhoBase);

    // Verificação: compara resultado obtido com o esperado
    expect(total).toBe(15); // 10 + 5 = 15
  });

  // ================================
  // Teste único: calcular total
  // ================================
  test("Deve calcular o total de um carrinho simples", () => {
    // Ação: chama a função que estamos testando
    const total = calcularTotal(carrinhoBase);

    // Verificação: compara resultado obtido com o esperado
    expect(total).toBe(15); // 10 + 5 = 15
  });
});
