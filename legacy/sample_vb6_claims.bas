Attribute VB_Name = "frmClaimStatus"
' SAMPLE ONLY — fictional VB6-ish form module for Cursor demos.
' Not affiliated with any payer. No PHI. Not a real COM component.

Option Explicit

Private Type ClaimRow
    ClaimId As String
    MemberId As String
    StatusCode As Integer   ' 1=Pending 2=InReview 3=Paid 4=Denied
    ServiceDate As String
    AmountCents As Long
    DenyCode As String
End Type

Private mClaims(1 To 4) As ClaimRow

Private Sub Form_Load()
    ' Seed fictional demo rows (never real member data)
    mClaims(1).ClaimId = "CLM-10001"
    mClaims(1).MemberId = "MBR-DEMO-001"
    mClaims(1).StatusCode = 3
    mClaims(1).ServiceDate = "20251102"
    mClaims(1).AmountCents = 12500

    mClaims(2).ClaimId = "CLM-10002"
    mClaims(2).MemberId = "MBR-DEMO-002"
    mClaims(2).StatusCode = 2
    mClaims(2).ServiceDate = "20251201"
    mClaims(2).AmountCents = 48200

    lblBanner.Caption = "Claim Status Inquiry (SAMPLE)"
End Sub

Private Sub btnLookup_Click()
    Dim i As Integer
    Dim found As Boolean
    found = False

    For i = LBound(mClaims) To UBound(mClaims)
        If mClaims(i).ClaimId = Trim$(txtClaimId.Text) Then
            lblStatus.Caption = StatusLabel(mClaims(i).StatusCode)
            lblAmount.Caption = Format$(mClaims(i).AmountCents / 100, "Currency")
            If mClaims(i).StatusCode = 4 Then
                lblDeny.Caption = mClaims(i).DenyCode
            Else
                lblDeny.Caption = ""
            End If
            found = True
            Exit For
        End If
    Next i

    If Not found Then
        MsgBox "Claim not found", vbExclamation, "Sample Lookup"
    End If
End Sub

Private Function StatusLabel(ByVal code As Integer) As String
    Select Case code
        Case 1: StatusLabel = "PENDING"
        Case 2: StatusLabel = "IN_REVIEW"
        Case 3: StatusLabel = "PAID"
        Case 4: StatusLabel = "DENIED"
        Case Else: StatusLabel = "UNKNOWN"
    End Select
End Function

' Business-ish rules implied by this sample (for documentation demos):
' 1) Lookup is by ClaimId string equality only.
' 2) Status is a numeric code mapped to display labels.
' 3) Denial code is only shown when status = Denied.
' 4) MemberId is held in memory but not displayed here (still sensitive).
