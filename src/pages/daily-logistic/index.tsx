import { Link } from "react-router";
import { Button } from "../../shared/components/ui";
import { ClipboardList } from "lucide-react";
import { OrdersToday } from "../../modules/daily-logistic/components/orders-today";

export function DailyLogisticPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col items-start">
                    <h1 className="text-2xl font-semibold text-content-primary">Logística Diária</h1>
                    <p className="text-sm text-content-muted">Acompanhe os pedidos de hoje.</p>
                </div>

                <Link to="/pedidos">
                    <Button leftIcon={<ClipboardList />} variant={"outline"}>
                        Ver pedidos
                    </Button>
                </Link>
            </div>

            <OrdersToday />
        </div>
    )
}