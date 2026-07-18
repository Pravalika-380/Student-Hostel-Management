import React, { useState, useRef } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Box,
    Typography,
    Alert,
    CircularProgress,
} from '@mui/material';
import { QrCodeScanner as QrIcon } from '@mui/icons-material';
import QrScanner from 'qr-scanner';

const QRScanner = ({ onScan, onClose }) => {
    const [error, setError] = useState('');
    const [scanning, setScanning] = useState(false);
    const videoRef = useRef(null);
    const scannerRef = useRef(null);

    const startScanner = async () => {
        try {
            setScanning(true);
            setError('');

            const scanner = new QrScanner(
                videoRef.current,
                (result) => {
                    scanner.stop();
                    setScanning(false);
                    onScan(result.data);
                },
                {
                    onDecodeError: (error) => {
                        console.log('Decode error:', error);
                    },
                    highlightScanRegion: true,
                    highlightCodeOutline: true,
                    maxScansPerSecond: 5,
                }
            );

            scannerRef.current = scanner;
            await scanner.start();
        } catch (error) {
            setError('Failed to access camera. Please ensure camera permissions are granted.');
            setScanning(false);
        }
    };

    const stopScanner = () => {
        if (scannerRef.current) {
            scannerRef.current.stop();
            scannerRef.current.destroy();
            scannerRef.current = null;
        }
        setScanning(false);
    };

    const handleClose = () => {
        stopScanner();
        onClose();
    };

    return (
        <Dialog
            open={true}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <QrIcon /> Scan QR Code
                </Box>
            </DialogTitle>
            <DialogContent>
                <Box sx={{ position: 'relative', width: '100%', pt: '100%' }}>
                    <video
                        ref={videoRef}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: 8,
                        }}
                    />
                    {!scanning && !error && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexDirection: 'column',
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                borderRadius: 2,
                            }}
                        >
                            <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>
                                Click to start scanning
                            </Typography>
                            <Button
                                variant="contained"
                                onClick={startScanner}
                                startIcon={<QrIcon />}
                            >
                                Start Camera
                            </Button>
                        </Box>
                    )}
                    {scanning && (
                        <Box
                            sx={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '70%',
                                height: '70%',
                                border: '2px dashed #2196f3',
                                borderRadius: 2,
                                pointerEvents: 'none',
                            }}
                        />
                    )}
                </Box>

                {error && (
                    <Alert severity="error" sx={{ mt: 2 }}>
                        {error}
                    </Alert>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Close</Button>
                {scanning && (
                    <Button onClick={stopScanner} color="error">
                        Stop Scanning
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default QRScanner;
