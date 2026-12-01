import { Check } from "lucide-react"
import { Dialog } from "radix-ui"
import { useState } from "react"
import { toast } from "react-toastify"
import { Button } from "../../../shared/components/ui"
import { getApiErrorMessage } from "../../../shared/lib/api"
import type { Order } from "../../orders/contracts/orders-contracts"
import type { DailyLogisticList } from "../hooks/use-get-orders-today"
import { useConfirmLogisticOrder } from "../hooks/use-confirm-logistic-order"

export function ConfirmLogisticOrderPopup({
    order,
    activeList,
    actionLabel,
}: {
    order: Order
    activeList: DailyLogisticList
    actionLabel: string
}) {
    const [isOpen, setIsOpen] = useState(false)
    const confirmation = useConfirmLogisticOrder(order.id, activeList)
    const isDelivery = activeList === "delivery"

    async function confirmAction() {
        try {
            await confirmation.confirm()
            toast.success(`Pedido marcado como ${actionLabel} com sucesso.`)
            setIsOpen(false)
        } catch (error) {
            toast.error(getApiErrorMessage(error, `Não foi possível marcar o pedido como ${actionLabel}.`))
        }
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Trigger asChild>
                <Button type="button" className="w-full sm:w-auto" variant="highlight" leftIcon={<Check />}>
                    Marcar como {actionLabel}
                </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-background-inverse/50 data-[state=open]:animate-fadeIn" />
                <Dialog.Content className="fixed left-1/2 top-1/2 z-[61] w-[90vw] max-w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-background-elevated p-5 focus:outline-none data-[state=open]:animate-fadeIn">
                    <Dialog.Title className="border-b border-brd-subtle pb-4 text-lg font-semibold text-content-primary">
                        Confirmar {isDelivery ? "entrega" : "recolhimento"}
                    </Dialog.Title>
                    <Dialog.Description className="mt-4 text-sm text-content-primary">
                        Confirma que o pedido de <b>{order.customer.name}</b> foi {actionLabel}?
                    </Dialog.Description>
                    <div className="mt-5 flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                            Voltar
                        </Button>
                        <Button type="button" variant="highlight" loading={confirmation.isPending} onClick={confirmAction}>
                            Confirmar
                        </Button>
                    </div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
