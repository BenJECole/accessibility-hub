'use client';

import { WixMyPlanItem } from '@/types/wix';
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  PDFViewer,
  PDFDownloadLink,
} from '@react-pdf/renderer';

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdffile: WixMyPlanItem[];
}

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#ffffff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  planSection: {
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#cccccc',
  },
  planTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  planDetail: {
    fontSize: 11,
    marginBottom: 4,
    color: '#333333',
  },
});

const PdfDocument = ({ selectedPlans }: { selectedPlans: WixMyPlanItem[] }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>My Accessibility Plan</Text>
      {selectedPlans.map((plan: WixMyPlanItem) => (
        <View key={plan._id} style={styles.planSection}>
          <Text style={styles.planTitle}>{plan.title}</Text>
          <Text style={styles.planDetail}>
            Duration: {plan.duration || 'N/A'}
          </Text>
          <Text style={styles.planDetail}>
            Cost: {plan.cost?.amount || 'N/A'}
          </Text>
          {plan.body && (
            <Text style={styles.planDetail}>Description: {plan.body}</Text>
          )}
          {plan.community && plan.community.length > 0 && (
            <Text style={styles.planDetail}>
              Community: {plan.community.join(', ')}
            </Text>
          )}
        </View>
      ))}
      <Text style={styles.planDetail}>Plan created on: {new Date().toLocaleString()}</Text>
    </Page>
  </Document>
);

export default function PdfModal({
  isOpen,
  onClose,
  pdffile,
}: PdfModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative flex h-5/6 w-11/12 flex-col rounded-lg bg-white shadow-lg md:w-4/5 lg:w-3/4">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-bold text-gray-900">My Accessibility Plan</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-500 transition-colors hover:text-gray-700"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-hidden">
          <PDFViewer style={{ width: '100%', height: '100%' }}>
            <PdfDocument selectedPlans={pdffile} />
          </PDFViewer>
        </div>

        {/* Footer with Download Button */}
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-md bg-gray-300 px-4 py-2 text-sm font-medium text-gray-800 transition-opacity hover:opacity-90"
          >
            Close
          </button>
          <PDFDownloadLink
            document={<PdfDocument selectedPlans={pdffile} />}
            fileName="my-accessibility-plan.pdf"
          >
            {({ loading }) => (
              <button
                disabled={loading}
                className="rounded-md bg-[#86CAEF] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-[#45464f]"
              >
                {loading ? 'Preparing...' : 'Download PDF'}
              </button>
            )}
          </PDFDownloadLink>
        </div>
      </div>
    </div>
  );
}