"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { mockAvailability, type Availability } from "@/lib/mock-data"
import { Calendar, Clock, Plus, X } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export default function ManagerAvailabilityPage() {
  const [availability, setAvailability] = useState<Availability[]>(mockAvailability)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newDate, setNewDate] = useState("")
  const [selectedSlots, setSelectedSlots] = useState<string[]>([])

  const handleAddAvailability = () => {
    if (newDate && selectedSlots.length > 0) {
      const newAvail: Availability = {
        id: String(availability.length + 1),
        managerId: "2",
        date: newDate,
        slots: selectedSlots,
      }
      setAvailability([...availability, newAvail])
      setIsDialogOpen(false)
      setNewDate("")
      setSelectedSlots([])
    }
  }

  const handleRemoveSlot = (availId: string, slot: string) => {
    setAvailability(
      availability
        .map((a) => {
          if (a.id === availId) {
            const newSlots = a.slots.filter((s) => s !== slot)
            return { ...a, slots: newSlots }
          }
          return a
        })
        .filter((a) => a.slots.length > 0),
    )
  }

  const toggleSlot = (slot: string) => {
    setSelectedSlots((prev) => (prev.includes(slot) ? prev.filter((s) => s !== slot) : [...prev, slot]))
  }

  return (
    <DashboardLayout title="Availability" allowedRoles={["manager"]}>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground">Manage your available time slots for interviews</p>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Availability
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-card-foreground">Add Availability</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="bg-secondary border-border"
                />
              </div>
              <div className="space-y-2">
                <Label>Available Time Slots</Label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <div
                      key={slot}
                      className={`flex items-center space-x-2 p-2 rounded-lg cursor-pointer transition-colors ${
                        selectedSlots.includes(slot) ? "bg-primary/20 border border-primary" : "bg-secondary"
                      }`}
                      onClick={() => toggleSlot(slot)}
                    >
                      <Checkbox checked={selectedSlots.includes(slot)} />
                      <span className="text-sm text-card-foreground">{slot}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddAvailability}>Save</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Availability Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {availability.map((avail) => (
          <Card key={avail.id} className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base text-card-foreground">
                <Calendar className="h-5 w-5 text-primary" />
                {avail.date}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {avail.slots.map((slot) => (
                  <div
                    key={slot}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary text-sm text-card-foreground"
                  >
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    {slot}
                    <button
                      onClick={() => handleRemoveSlot(avail.id, slot)}
                      className="ml-1 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
