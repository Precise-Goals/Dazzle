import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Mocked industrial EV data for testing
    const mockedData = [
      {
        id: "HV-004",
        vehicleType: "Heavy Hauler Unit 04",
        batterySoH: 78,
        status: "Warning"
      },
      {
        id: "LV-012",
        vehicleType: "Logistics Van 12",
        batterySoH: 95,
        status: "Healthy"
      },
      {
        id: "FL-001",
        vehicleType: "Forklift Alpha",
        batterySoH: 58,
        status: "Critical"
      }
    ];

    return NextResponse.json({ success: true, data: mockedData }, { status: 200 });
  } catch (error) {
    console.error("APM Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch APM data" },
      { status: 500 }
    );
  }
}
