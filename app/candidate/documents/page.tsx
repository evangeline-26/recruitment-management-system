"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FileText, Upload, CheckCircle, XCircle, Trash2, Eye } from "lucide-react"

interface Document {
  id: string
  name: string
  type: "resume" | "bankStatement" | "payslips" | "relievingOrder"
  uploaded: boolean
  fileName?: string
  uploadDate?: string
}

export default function CandidateDocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: "1",
      name: "Resume / CV",
      type: "resume",
      uploaded: true,
      fileName: "John_Doe_Resume.pdf",
      uploadDate: "2025-01-02",
    },
    {
      id: "2",
      name: "Bank Statement",
      type: "bankStatement",
      uploaded: false,
    },
    {
      id: "3",
      name: "Payslips (Last 3 months)",
      type: "payslips",
      uploaded: false,
    },
    {
      id: "4",
      name: "Relieving Order",
      type: "relievingOrder",
      uploaded: false,
    },
  ])

  const handleFileUpload = (docId: string, file: File | null) => {
    if (file) {
      setDocuments(
        documents.map((doc) =>
          doc.id === docId
            ? { ...doc, uploaded: true, fileName: file.name, uploadDate: new Date().toISOString().split("T")[0] }
            : doc,
        ),
      )
    }
  }

  const handleDelete = (docId: string) => {
    setDocuments(
      documents.map((doc) =>
        doc.id === docId ? { ...doc, uploaded: false, fileName: undefined, uploadDate: undefined } : doc,
      ),
    )
  }

  const uploadedCount = documents.filter((d) => d.uploaded).length

  return (
    <DashboardLayout title="Documents" allowedRoles={["candidate"]}>
      {/* Progress */}
      <Card className="bg-card border-border mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-card-foreground">Document Verification</h3>
              <p className="text-sm text-muted-foreground mt-1">Upload all required documents for verification</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">
                {uploadedCount}/{documents.length}
              </p>
              <p className="text-xs text-muted-foreground">Uploaded</p>
            </div>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${(uploadedCount / documents.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Documents List */}
      <div className="grid gap-4 md:grid-cols-2">
        {documents.map((doc) => (
          <Card key={doc.id} className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="text-base text-card-foreground">{doc.name}</span>
                </div>
                {doc.uploaded ? (
                  <CheckCircle className="h-5 w-5 text-accent" />
                ) : (
                  <XCircle className="h-5 w-5 text-muted-foreground" />
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {doc.uploaded ? (
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-secondary/50">
                    <p className="text-sm font-medium text-card-foreground truncate">{doc.fileName}</p>
                    <p className="text-xs text-muted-foreground mt-1">Uploaded on {doc.uploadDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Eye className="mr-2 h-4 w-4" />
                      View
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-destructive hover:text-destructive bg-transparent"
                      onClick={() => handleDelete(doc.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Drag and drop or click to upload</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, DOC, DOCX (Max 5MB)</p>
                  </div>
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileUpload(doc.id, e.target.files?.[0] || null)}
                    className="bg-secondary border-border"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
