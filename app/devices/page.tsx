import DeviceSection from "@/components/device-section";
import Header from "@/components/header";

export default function BluetoothSettingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-slate-50 dark:to-slate-950">
      <Header />
      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Bluetooth</h1>
        <DeviceSection />
      </main>
    </div>
  );
}