"use client";

import Link from "next/link";
import { Button } from "antd";

export default function Home() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Assignment 26 • Students API</h1>

      <Link href="/students">
        <Button type="primary" size="large">
          Go to Students Page
        </Button>
      </Link>
    </div>
  );
}
