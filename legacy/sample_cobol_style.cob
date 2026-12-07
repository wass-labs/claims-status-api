      * SAMPLE ONLY — fictional COBOL-style snippet for demo/documentation.
      * Not affiliated with any payer. No PHI. Not compilable production code.
       IDENTIFICATION DIVISION.
       PROGRAM-ID. CLMSTAT1.
       AUTHOR. DEMO-AUTHOR.
      ************************************************************
      * PURPOSE: LOOK UP CLAIM STATUS FROM VSAM-ISH STORE
      * NOTES:  SYNTHETIC TRAINING ARTIFACT FOR CURSOR DEMOS
      ************************************************************
       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT CLAIM-FILE ASSIGN TO CLMVSAM
               ORGANIZATION IS INDEXED
               ACCESS MODE IS RANDOM
               RECORD KEY IS CLM-ID.
       DATA DIVISION.
       FILE SECTION.
       FD  CLAIM-FILE.
       01  CLAIM-REC.
           05 CLM-ID           PIC X(10).
           05 CLM-MBR-ID       PIC X(12).
           05 CLM-STATUS       PIC X(02).
              88 STAT-PEND     VALUE '01'.
              88 STAT-REVIEW   VALUE '02'.
              88 STAT-PAID     VALUE '03'.
              88 STAT-DENY     VALUE '04'.
           05 CLM-SVC-DATE     PIC 9(08).
           05 CLM-AMT-CENTS    PIC 9(09).
           05 CLM-DENY-CD      PIC X(08).
       WORKING-STORAGE SECTION.
       01  WS-REQ-CLM-ID       PIC X(10).
       01  WS-FOUND-FLAG       PIC X VALUE 'N'.
           88 FOUND            VALUE 'Y'.
           88 NOT-FOUND        VALUE 'N'.
       01  WS-OUT-STATUS       PIC X(10).
       PROCEDURE DIVISION.
       MAIN-PARA.
           ACCEPT WS-REQ-CLM-ID
           OPEN INPUT CLAIM-FILE
           MOVE WS-REQ-CLM-ID TO CLM-ID
           READ CLAIM-FILE
               INVALID KEY
                   SET NOT-FOUND TO TRUE
               NOT INVALID KEY
                   SET FOUND TO TRUE
           END-READ
           IF FOUND
               EVALUATE TRUE
                   WHEN STAT-PEND
                       MOVE 'PENDING' TO WS-OUT-STATUS
                   WHEN STAT-REVIEW
                       MOVE 'IN_REVIEW' TO WS-OUT-STATUS
                   WHEN STAT-PAID
                       MOVE 'PAID' TO WS-OUT-STATUS
                   WHEN STAT-DENY
                       MOVE 'DENIED' TO WS-OUT-STATUS
                   WHEN OTHER
                       MOVE 'UNKNOWN' TO WS-OUT-STATUS
               END-EVALUATE
               DISPLAY 'STATUS=' WS-OUT-STATUS
               IF STAT-DENY
                   DISPLAY 'DENY-CD=' CLM-DENY-CD
               END-IF
           ELSE
               DISPLAY 'NOT-FOUND'
           END-IF
           CLOSE CLAIM-FILE
           STOP RUN.
