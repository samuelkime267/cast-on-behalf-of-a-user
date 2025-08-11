"use client";

import Button from "@/components/Button";
import usePollSignedKey from "@/utils/useSignPollKey";
import axios from "axios";
import React, { useEffect, useState } from "react";
import QRCode from "react-qr-code";

export default function ConnectPage() {
  const [isFetching, setIsFetching] = useState(false);
  const [initiateSignerErr, setInitiateSignerErr] = useState<string>();
  const [deeplinkUrl, setDeeplinkUrl] = useState<string>();
  const [token, setToken] = useState<string>();

  const { startPolling, stopPolling, requestSigned } = usePollSignedKey(token);

  useEffect(() => {
    async function fetchData() {
      setIsFetching(true);
      const res = await fetch("http://localhost:3000/api/intiate-signer");
      if (!res.ok) {
        setInitiateSignerErr("Something went wrong");
        setIsFetching(false);
        return;
      }

      const { deeplinkUrl, token } = await res.json();

      setDeeplinkUrl(deeplinkUrl);
      setToken(token);
      startPolling();
      setIsFetching(false);
    }

    if (!isFetching) return;
    fetchData();

    return () => {
      stopPolling();
    };
  }, [isFetching, startPolling, stopPolling]);

  useEffect(() => {
    if (requestSigned) {
      stopPolling();
      alert("request signed");
    }
  }, [requestSigned, stopPolling]);

  if (initiateSignerErr) return <div>{initiateSignerErr}</div>;

  return (
    <div className="flex flex-col items-center justify-center h-screen gap-8">
      {deeplinkUrl && (
        <div className="flex items-center justify-center flex-col gap-4">
          <QRCode value={deeplinkUrl} />
          <p className="text-red-800">
            Scan with your phone to approve app to cast with your account
          </p>
        </div>
      )}
      <Button disabled={isFetching} onClick={() => setIsFetching(true)}>
        {isFetching ? "Fetching link..." : "Connect with farcaster"}
      </Button>
    </div>
  );
}
