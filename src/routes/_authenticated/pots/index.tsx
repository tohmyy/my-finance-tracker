import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'
import { Circle, EllipsisIcon } from 'lucide-react'
import { useMemo, useState, useEffect } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export const Route = createFileRoute('/_authenticated/pots/')({
  component: RouteComponent,
})

type Pot = {
  id: number
  title: string
  totalSaved: number
  target: number
  progressPercent: number
  theme: Theme
}

type Theme = {
  name: string
  label: string
  hex: string
}

const themeOptions: Theme[] = [
  { name: 'green', label: 'Green', hex: '#277C78' },
  { name: 'navy', label: 'Navy', hex: '#201F24' },
  { name: 'cyan', label: 'Cyan', hex: '#82C9D7' },
  { name: 'yellow', label: 'Yellow', hex: '#F2CDAC' },
  { name: 'purple', label: 'Purple', hex: '#826CB0' },
]

const initialPots: Pot[] = [
  { id: 1, title: 'Savings', totalSaved: 100, target: 2000, progressPercent: 7.95, theme: themeOptions[0] },
  { id: 2, title: 'Emergency Fund', totalSaved: 450, target: 1000, progressPercent: 45, theme: themeOptions[1] },
  { id: 3, title: 'Rent', totalSaved: 800, target: 1200, progressPercent: 66.7, theme: themeOptions[2] },
  { id: 4, title: 'Travel', totalSaved: 300, target: 1500, progressPercent: 20, theme: themeOptions[3] },
  { id: 5, title: 'Investments', totalSaved: 1200, target: 5000, progressPercent: 24, theme: themeOptions[4] },
]

type PotFormState = {
  title: string
  target: string
  totalSaved: string
  themeName: string
}

const defaultPotForm: PotFormState = {
  title: '',
  target: '',
  totalSaved: '',
  themeName: 'green',
}

function MoneyModal({
  open,
  onOpenChange,
  mode,
  pot,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: 'add' | 'withdraw'
  pot: Pot | null
  onConfirm: (amount: number) => void
}) {
  const [amountInput, setAmountInput] = useState('')

  const parsedAmount = Math.max(Number(amountInput) || 0, 0)
  const currentSaved = pot?.totalSaved ?? 0
  const target = pot?.target ?? 0
  const color = pot?.theme.hex ?? '#277C78'

  const projectedSaved = useMemo(() => {
    if (!pot) return 0
    return mode === 'add'
      ? currentSaved + parsedAmount
      : Math.max(currentSaved - parsedAmount, 0)
  }, [pot, mode, currentSaved, parsedAmount])


  
  const projectedPercent = useMemo(() => {
    if (!target) return 0
    return Math.min((projectedSaved / target) * 100, 100)
  }, [projectedSaved, target])

  const currentPercent = useMemo(() => {
    if (!target) return 0
    return Math.min((currentSaved / target) * 100, 100)
  }, [currentSaved, target])

  const deltaPercent = useMemo(() => {
    return Math.max(Math.abs(projectedPercent - currentPercent), 0)
  }, [projectedPercent, currentPercent])

  const additionColor = '#277C78'
  const withdrawalColor = '#C94736'

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        onOpenChange(nextOpen)
        if (!nextOpen) setAmountInput('')
      }}
    >
      <DialogContent className="sm:max-w-sm max-w-[50vw]">
        <DialogHeader>
          <DialogTitle>{mode === 'add' ? 'Add Money' : 'Withdraw Money'}</DialogTitle>
          <DialogDescription className="text-[12px]">
            {mode === 'add'
              ? `Add money to your pot to keep it separate from your main balance. As soon as you add this money, it will be deducted from your current balance.`
              : `Withdraw from your pot to put money back in your main balance. This will reduce the amount you have in this pot.`}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">


          <div className="flex justify-between items-center">
            <p className="text-[12px] text-gray-500">New amount</p>
            <p className="text-large font-bold">${projectedSaved.toFixed(2)}</p>
          </div>

          <div className="w-full h-[12px] p-[2px] rounded-sm bg-beige-100">
            <div className="relative h-full w-full rounded-sm overflow-hidden">
              {mode === 'add' ? (
                <>
                  <div
                    className="absolute left-0 top-0 h-full rounded-sm"
                    style={{ width: `${currentPercent}%`, backgroundColor: color }}
                  />
                  <div
                    className="absolute top-0 h-full rounded-sm"
                    style={{
                      left: `${currentPercent}%`,
                      width: `${deltaPercent}%`,
                      backgroundColor: additionColor,
                    }}
                  />
                </>
              ) : (
                <>
                  <div
                    className="absolute left-0 top-0 h-full rounded-sm"
                    style={{ width: `${projectedPercent}%`, backgroundColor: color }}
                  />
                  <div
                    className="absolute top-0 h-full rounded-sm"
                    style={{
                      left: `${projectedPercent}%`,
                      width: `${deltaPercent}%`,
                      backgroundColor: withdrawalColor,
                    }}
                  />
                </>
              )}
            </div>
          </div>

          <div className="flex justify-between items-center text-[12px]">
            <p>{projectedPercent.toFixed(2)}%</p>
            <p>Target of ${target.toLocaleString()}</p>
          </div>

          <div className='relative'>
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">$</span>
            <Input
            className='pl-7'
              type="number"
              min="0"
              placeholder={mode === 'add' ? 'Amount to add' : 'Amount to withdraw'}
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              />
            </div>

        </div>

        <DialogFooter className="grid grid-cols-1">
          <DialogClose asChild>
            <Button
              type="button"
              className="w-full bg-gray-900"
              variant={mode === 'add' ? 'default' : 'destructive'}
              onClick={() => {
                onConfirm(parsedAmount)
                onOpenChange(false)
                setAmountInput('')
              }}
              disabled={!pot || parsedAmount <= 0}
            >
              {mode === 'add' ? 'Confirm Addition' : 'Confirm Withdrawal'}
            </Button>
          </DialogClose>
          
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}



function DeletePotModal({
  open,
  onOpenChange,
  potTitle,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  potTitle: string
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm max-w-[50vw]">
        <DialogHeader>
          <DialogTitle>Delete '{potTitle}'?</DialogTitle>
          <DialogDescription className="text-[12px]">
            Are you sure you want to delete this pot? This action cannot be reversed, and all the data inside it will be removed forever.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <DialogClose asChild>
            <Button type="button" variant="destructive" className="w-full">
              Yes, Confirm Deletion
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              No, Go Back
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}



function PotModal({
  open,
  onOpenChange,
  mode,
  form,
  onFormChange,
  onSubmit,
  selectedPot,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: 'add' | 'edit'
  form: PotFormState
  onFormChange: (field: keyof PotFormState, value: string) => void
  onSubmit: () => void
  selectedPot?: Pot | null
}) {
  const target = Math.max(Number(form.target) || 0, 0)

  useEffect(() => {
    if (open && mode === 'edit' && selectedPot) {
      onFormChange('themeName', selectedPot.theme.name)
    }
  }, [open, mode, selectedPot?.id])

  const selectedTheme =
    themeOptions.find((theme) => theme.name === form.themeName) ?? themeOptions[0]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm max-w-[50vw]">
        <DialogHeader>
          <DialogTitle>{mode === 'add' ? 'Add New Pot' : 'Edit Pot'}</DialogTitle>
          <DialogDescription className="text-[12px]">
            {mode === 'add'
              ? 'Create a new pot to set savings targets and keep track of your progress.'
              : 'Update this pot and preview the progress before saving.'}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4">
          <Input
            placeholder="Pot name"
            value={form.title}
            onChange={(event) => onFormChange('title', event.target.value)}
          />

          <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">$</span>
            <Input
              className="pl-7"
              type="number"
              min="0"
              placeholder="Target amount"
              value={form.target}
              onChange={(event) => onFormChange('target', event.target.value)}
            />
          </div>

          {/* <div className="relative">
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-light">$</span>
            <Input
              className="pl-7"
              type="number"
              min="0"
              placeholder="Starting amount"
              value={form.totalSaved}
              onChange={(event) => onFormChange('totalSaved', event.target.value)}
            />
          </div> */}
          <div className='relative'>
            <span className="text-medium absolute left-3 top-1/2 -translate-y-1/2  font-light">
              <Circle
                color="none"
                className="fill-current"
                style={{ color: selectedTheme.hex }}
                height={15}
                width={15}
                />
            </span>
            <select
              className="pl-7 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={form.themeName}
              onChange={(event) => onFormChange('themeName', event.target.value)}
              >
              {themeOptions.map((theme) => (
                <option value={theme.name} key={theme.name}>
                  {theme.label}
                </option>
              ))}
            </select>
            </div>
        </div>

        <DialogFooter className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <DialogClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              Cancel
            </Button>
          </DialogClose>
          <Button
            type="button"
            className="w-full bg-gray-900 text-white hover:bg-gray-800"
            onClick={onSubmit}
            disabled={!form.title || target <= 0}
          >
            {mode === 'add' ? 'Add Pot' : 'Save Changes'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const PotsComponent = () => {
  const [pots, setPots] = useState<Pot[]>(initialPots)

  const [openEditPot, setOpenEditPot] = useState(false)
  const [openDeletePot, setOpenDeletePot] = useState(false)
  const [openAddMoney, setOpenAddMoney] = useState(false)
  const [openWithdrawMoney, setOpenWithdrawMoney] = useState(false)
  const [activePotId, setActivePotId] = useState<number | null>(null)


  const [openNewPot, setOpenNewPot] = useState(false)
const [potFormMode, setPotFormMode] = useState<'add' | 'edit'>('add')
const [potForm, setPotForm] = useState<PotFormState>(defaultPotForm)

  function openDeletePotFunction(id: number, open: boolean) {
    setActivePotId(id)
    setOpenDeletePot(open)
  }

  function openAddMoneyFunction(id: number, open: boolean) {
    setActivePotId(id)
    setOpenAddMoney(open)
  }

  function openWithdrawMoneyFunction(id: number, open: boolean) {
    setActivePotId(id)
    setOpenWithdrawMoney(open)
  }

  const activePot = pots.find((p) => p.id === activePotId) ?? null

  function applyAddMoney(amount: number) {
    if (!activePotId) return
    setPots((prev) =>
      prev.map((pot) => {
        if (pot.id !== activePotId) return pot
        const totalSaved = pot.totalSaved + amount
        const progressPercent = Math.min((totalSaved / pot.target) * 100, 100)
        return { ...pot, totalSaved, progressPercent }
      }),
    )
  }

  function applyWithdrawMoney(amount: number) {
    if (!activePotId) return
    setPots((prev) =>
      prev.map((pot) => {
        if (pot.id !== activePotId) return pot
        const totalSaved = Math.max(pot.totalSaved - amount, 0)
        const progressPercent = Math.min((totalSaved / pot.target) * 100, 100)
        return { ...pot, totalSaved, progressPercent }
      }),
    )
  }

  function handlePotFormChange(field: keyof PotFormState, value: string) {
  setPotForm((prev) => ({ ...prev, [field]: value }))
  }
  
function openNewPotFunction(open: boolean) {
  setActivePotId(null)
  setPotFormMode('add')
  setPotForm(defaultPotForm)
  setOpenNewPot(open)
}

function openEditPotFunction(id: number, open: boolean) {
  const selectedPot = pots.find((pot) => pot.id === id)
  if (!selectedPot) return

  setActivePotId(id)
  setPotFormMode('edit')
  setPotForm({
    title: selectedPot.title,
    target: String(selectedPot.target),
    totalSaved: String(selectedPot.totalSaved),
    themeName: selectedPot.theme.name,
  })
  setOpenEditPot(open)
}

function handleSavePot() {
  const target = Math.max(Number(potForm.target) || 0, 0)
  const totalSaved = Math.max(Number(potForm.totalSaved) || 0, 0)
  const progressPercent = target ? Math.min((totalSaved / target) * 100, 100) : 0
  const selectedTheme =
    themeOptions.find((theme) => theme.name === potForm.themeName) ?? themeOptions[0]

  if (!potForm.title || target <= 0) return

  if (potFormMode === 'add') {
    const nextId = pots.length ? Math.max(...pots.map((pot) => pot.id)) + 1 : 1

    setPots((prev) => [
      ...prev,
      {
        id: nextId,
        title: potForm.title,
        target,
        totalSaved,
        progressPercent,
        theme: selectedTheme,
      },
    ])

    setOpenNewPot(false)
  } else if (activePotId !== null) {
    setPots((prev) =>
      prev.map((pot) =>
        pot.id === activePotId
          ? {
              ...pot,
              title: potForm.title,
              target,
              totalSaved,
              progressPercent,
              theme: selectedTheme,
            }
          : pot,
      ),
    )

    setOpenEditPot(false)
  }

  setPotForm(defaultPotForm)
}

  return (
    <div className="grid grid-cols-1 gap-6 p-8 xs:px-4 md:p-8">
      <div className="flex justify-between">
        <p className="text-large font-bold">Pots</p>
        <Button variant="default" onClick={() => openNewPotFunction(true)}>
          +Add New Pot
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {pots.map((card) => {
          const color = card.theme.hex
          return (
            <Card key={card.id}>
              <CardContent>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-2">
                      <Circle color="none" className="fill-current" style={{ color }} height={15} width={15} />
                      {card.title}
                    </span>

                    <Popover>
                      <PopoverTrigger asChild>
                        <EllipsisIcon className="text-gray-300 cursor-pointer hover:text-secondary-navy" size={15} />
                      </PopoverTrigger>
                      <PopoverContent align="end" className="w-full select-text pointer-events-auto p-0">
                        <div className="flex flex-col divide-y divide-gray-100">
                          <div className="text-small w-full text-left p-3 hover:bg-muted transition-colors cursor-pointer" onClick={() => openEditPotFunction(card.id, true)}>
                            Edit Pot
                          </div>
                          <div className="text-small text-secondary-red w-full text-left p-3 hover:bg-muted transition-colors cursor-pointer" onClick={() => openDeletePotFunction(card.id, true)}>
                            Delete Pot
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="flex justify-between items-center">
                    <p className="text-[12px] text-gray-500">Total saved</p>
                    <p className="text-large font-bold">${card.totalSaved.toFixed(2)}</p>
                  </div>

                  <div className="w-full h-[12px] p-[2px] rounded-sm bg-beige-100">
                    <div className="h-full rounded-sm" style={{ width: `${card.progressPercent}%`, backgroundColor: color }} />
                  </div>

                  <div className="flex justify-between items-center text-[12px] mb-6">
                    <p>{card.progressPercent.toFixed(2)}%</p>
                    <p>Target of ${card.target.toLocaleString()}</p>
                  </div>

                  <div className="flex gap-4">
                    <Button className="flex-1 p-6 bg-beige-100" variant="secondary" onClick={() => openAddMoneyFunction(card.id, true)}>
                      + Add Money
                    </Button>
                    <Button className="flex-1 p-6 bg-beige-100" variant="secondary" onClick={() => openWithdrawMoneyFunction(card.id, true)}>
                      Withdraw
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <DeletePotModal open={openDeletePot} onOpenChange={setOpenDeletePot} potTitle={activePot?.title ?? ''} />

      <MoneyModal open={openAddMoney} onOpenChange={setOpenAddMoney} mode="add" pot={activePot} onConfirm={applyAddMoney} />

      <MoneyModal open={openWithdrawMoney} onOpenChange={setOpenWithdrawMoney} mode="withdraw" pot={activePot} onConfirm={applyWithdrawMoney} />
    
        <PotModal
  open={openNewPot}
  onOpenChange={setOpenNewPot}
  mode="add"
  form={potForm}
  onFormChange={handlePotFormChange}
  onSubmit={handleSavePot}
/>

<PotModal
  open={openEditPot}
  onOpenChange={setOpenEditPot}
  mode="edit"
  form={potForm}
  onFormChange={handlePotFormChange}
  onSubmit={handleSavePot}
  selectedPot={activePot}
/>

    </div>
  )
}

function RouteComponent() {
  return (
    <div>
      <PotsComponent />
    </div>
  )
}