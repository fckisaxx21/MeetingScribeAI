import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
  const [sales, setSales] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.isAdmin) {
      setLocation("/");
      return;
    }

    fetchSales(user.id);
  }, [setLocation]);

  const fetchSales = async (adminId: string) => {
    try {
      const response = await fetch("/api/sales", {
        headers: { "x-admin-id": adminId },
      });

      if (!response.ok) throw new Error("Erro ao carregar vendas");

      const data = await response.json();
      setSales(data.sales || []);
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLocation("/");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartItemCount={0} />
      <main className="flex-1 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-heading font-bold">Painel de Vendas</h1>
            <Button variant="outline" onClick={handleLogout} data-testid="button-logout">
              Sair
            </Button>
          </div>

          {isLoading ? (
            <Card className="p-8 text-center">
              <p>Carregando vendas...</p>
            </Card>
          ) : sales.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Nenhuma venda ainda</p>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <Card className="p-6">
                  <p className="text-muted-foreground mb-2">Total de Vendas</p>
                  <p className="text-3xl font-bold">{sales.length}</p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground mb-2">Total de Receita</p>
                  <p className="text-3xl font-bold">
                    R$ {sales.reduce((sum, s) => sum + parseFloat(s.totalPrice), 0).toFixed(2)}
                  </p>
                </Card>
                <Card className="p-6">
                  <p className="text-muted-foreground mb-2">Vendas Confirmadas</p>
                  <p className="text-3xl font-bold">
                    {sales.filter(s => s.status === 'approved').length}
                  </p>
                </Card>
              </div>

              <Card className="p-6">
                <h2 className="text-xl font-heading font-semibold mb-4">Últimas Vendas</h2>
                <div className="space-y-3">
                  {sales.map((sale) => (
                    <div key={sale.id} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-semibold">{sale.buyerEmail}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(sale.createdAt).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">R$ {parseFloat(sale.totalPrice).toFixed(2)}</p>
                          <p className={`text-sm ${sale.status === 'approved' ? 'text-green-600' : 'text-yellow-600'}`}>
                            {sale.status === 'approved' ? 'Confirmado' : 'Pendente'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
