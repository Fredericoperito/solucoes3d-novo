import { supabase } from '@/lib/supabase';
import { Printer, Package, MessageSquare } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function Home() {
  // Busca os produtos do banco de dados
  const { data: produtos, error } = await supabase
    .from('produtos')
    .select('*');

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-violet-700 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Soluções 3D</h1>
        <p className="text-xl text-violet-100 max-w-2xl mx-auto">
          Transformando suas ideias em realidade com impressão 3D de alta qualidade.
        </p>
      </header>

      {/* Lista de Produtos */}
      <section className="max-w-6xl mx-auto py-12 px-4">
        <h2 className="text-3xl font-bold mb-8 flex items-center gap-2">
          <Package className="text-violet-600" />
          Nossos Produtos
        </h2>

        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            Erro ao carregar produtos: {error.message}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {produtos?.map((produto) => (
            <div key={produto.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                {produto.imagem_url ? (
                  <img src={produto.imagem_url} alt={produto.nome} className="w-full h-full object-cover" />
                ) : (
                  <Printer className="w-12 h-12 text-gray-400" />
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{produto.nome}</h3>
                <p className="text-gray-600 text-sm mb-4">{produto.descricao}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-violet-700">
                    R$ {produto.preco?.toFixed(2)}
                  </span>
                  <button className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-700 flex items-center gap-2">
                    <MessageSquare size={18} />
                    Orçar
                  </button>
                </div>
              </div>
            </div>
          ))}

          {produtos?.length === 0 && (
            <p className="text-gray-500 col-span-full text-center py-12">
              Nenhum produto cadastrado ainda no banco de dados.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}