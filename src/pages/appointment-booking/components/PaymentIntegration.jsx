import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';
import { formatCurrency, CONSULTATION_FEES } from '../../../utils/currency';

const PaymentIntegration = ({ selectedDoctor, selectedSlot, onPaymentComplete, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [insuranceVerified, setInsuranceVerified] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [processing, setProcessing] = useState(false);

  // Updated fees in Indian Rupees
  const consultationFee = selectedDoctor?.consultationFee || CONSULTATION_FEES?.specialist;
  const platformFee = 50; // Updated to INR
  const gstAmount = Math.round((consultationFee + platformFee) * 0.18); // 18% GST
  const insuranceCoverage = insuranceVerified ? consultationFee * 0.8 : 0;
  const totalAmount = consultationFee + platformFee + gstAmount - insuranceCoverage;

  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: 'Smartphone',
      description: 'PhonePe, Google Pay, Paytm, BHIM',
      popular: true
    },
    {
      id: 'card',
      name: 'Credit/Debit Card',
      icon: 'CreditCard',
      description: 'Visa, Mastercard, RuPay, American Express'
    },
    {
      id: 'netbanking',
      name: 'Net Banking',
      icon: 'Building2',
      description: 'All major Indian banks supported'
    },
    {
      id: 'wallet',
      name: 'Digital Wallet',
      icon: 'Wallet',
      description: 'Paytm, Amazon Pay, MobiKwik'
    },
    {
      id: 'insurance',
      name: 'Insurance Direct Billing',
      icon: 'Shield',
      description: 'Direct claim processing (Cashless)'
    }
  ];

  const handleCardInputChange = (e) => {
    const { name, value } = e?.target;
    let formattedValue = value;

    if (name === 'number') {
      formattedValue = value?.replace(/\s/g, '')?.replace(/(.{4})/g, '$1 ')?.trim();
    } else if (name === 'expiry') {
      formattedValue = value?.replace(/\D/g, '')?.replace(/(\d{2})(\d{2})/, '$1/$2');
    } else if (name === 'cvv') {
      formattedValue = value?.replace(/\D/g, '')?.slice(0, 3);
    }

    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }));
  };

  const handleInsuranceVerification = () => {
    setInsuranceVerified(!insuranceVerified);
  };

  const handlePayment = async () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      onPaymentComplete({
        paymentMethod,
        amount: totalAmount,
        transactionId: `TXN${Date.now()}`,
        insuranceCovered: insuranceCoverage > 0
      });
    }, 3000);
  };

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case 'upi':
        return (
          <div className="space-y-4">
            <Input
              label="UPI ID (Optional)"
              placeholder="yourname@paytm / yourname@phonepe"
              className="text-center"
            />
            <div className="text-center">
              <div className="w-48 h-48 bg-gradient-to-br from-primary/10 to-success/10 rounded-2xl mx-auto mb-4 flex items-center justify-center border-2 border-dashed border-primary/30">
                <div className="text-center">
                  <Icon name="QrCode" size={64} className="text-primary mx-auto mb-2" />
                  <p className="text-sm font-medium text-text-primary">UPI QR Code</p>
                  <p className="text-xs text-text-secondary mt-1">
                    Scan with any UPI app
                  </p>
                </div>
              </div>
              <div className="flex justify-center space-x-4 mb-4">
                {['PhonePe', 'Google Pay', 'Paytm', 'BHIM']?.map((app) => (
                  <div key={app} className="text-center">
                    <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center mb-1">
                      <Icon name="Smartphone" size={20} className="text-text-secondary" />
                    </div>
                    <span className="text-xs text-text-secondary">{app}</span>
                  </div>
                ))}
              </div>
              <p className="text-sm text-text-secondary">
                Amount: <span className="font-semibold text-primary">{formatCurrency(totalAmount)}</span>
              </p>
            </div>
          </div>
        );
      
      case 'card':
        return (
          <div className="space-y-4">
            <Input
              label="Card Number"
              name="number"
              value={cardDetails?.number}
              onChange={handleCardInputChange}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Expiry Date"
                name="expiry"
                value={cardDetails?.expiry}
                onChange={handleCardInputChange}
                placeholder="MM/YY"
                maxLength={5}
              />
              <Input
                label="CVV"
                name="cvv"
                value={cardDetails?.cvv}
                onChange={handleCardInputChange}
                placeholder="123"
                maxLength={3}
              />
            </div>
            <Input
              label="Cardholder Name"
              name="name"
              value={cardDetails?.name}
              onChange={handleCardInputChange}
              placeholder="John Doe"
            />
          </div>
        );

      case 'netbanking':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {['SBI', 'HDFC', 'ICICI', 'Axis', 'PNB', 'BOB']?.map((bank) => (
                <button
                  key={bank}
                  className="p-3 border border-border rounded-lg hover:border-primary medical-transition text-center"
                >
                  <div className="w-8 h-8 bg-muted rounded mx-auto mb-2 flex items-center justify-center">
                    <Icon name="Building2" size={16} className="text-text-secondary" />
                  </div>
                  <span className="text-sm font-medium">{bank}</span>
                </button>
              ))}
            </div>
            <Button variant="outline" className="w-full">
              <Icon name="Search" size={16} className="mr-2" />
              Other Banks
            </Button>
          </div>
        );
      
      case 'wallet':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {['Paytm', 'Amazon Pay', 'MobiKwik']?.map((wallet) => (
                <button
                  key={wallet}
                  className="p-4 border border-border rounded-lg hover:border-primary medical-transition text-center"
                >
                  <div className="w-8 h-8 bg-muted rounded mx-auto mb-2"></div>
                  <span className="text-sm font-medium">{wallet}</span>
                </button>
              ))}
            </div>
          </div>
        );
      
      case 'insurance':
        return (
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Shield" size={20} className="text-blue-600" />
                <span className="font-medium text-blue-800">Cashless Treatment</span>
              </div>
              <p className="text-sm text-blue-700">
                Your insurance covers 80% of consultation fees
              </p>
            </div>
            <Input
              label="Insurance Policy Number"
              placeholder="Enter your policy number"
            />
            <Input
              label="Insurance Company"
              placeholder="Select your insurance provider"
            />
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">
            Payment & Confirmation
          </h3>
          <p className="text-text-secondary">
            Complete your appointment booking
          </p>
        </div>
        <Button variant="ghost" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back
        </Button>
      </div>
      
      {/* Appointment Summary */}
      <div className="bg-gradient-to-r from-primary/5 to-success/5 rounded-xl p-4 border border-primary/20">
        <h4 className="font-medium text-text-primary mb-3 flex items-center">
          <Icon name="Calendar" size={16} className="mr-2 text-primary" />
          Appointment Summary
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Doctor:</span>
            <span className="font-medium text-text-primary">{selectedDoctor?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Specialization:</span>
            <span className="text-text-primary">{selectedDoctor?.specialization}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Date & Time:</span>
            <span className="text-text-primary">{selectedSlot?.time}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Token Number:</span>
            <span className="font-medium text-primary">#{selectedSlot?.queuePosition || Math.floor(Math.random() * 100) + 100}</span>
          </div>
        </div>
      </div>

      {/* Insurance Verification */}
      <div className="space-y-3">
        <Checkbox
          label="I have health insurance (Cashless treatment available)"
          checked={insuranceVerified}
          onChange={handleInsuranceVerification}
        />
        {insuranceVerified && (
          <div className="ml-6 p-3 bg-success/10 border border-success/20 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm text-success font-medium">
                Insurance verified - 80% coverage applied
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Payment Method Selection */}
      <div className="space-y-3">
        <h4 className="font-medium text-text-primary">Choose Payment Method</h4>
        <div className="grid grid-cols-1 gap-3">
          {paymentMethods?.map((method) => (
            <button
              key={method?.id}
              onClick={() => setPaymentMethod(method?.id)}
              className={`p-4 rounded-xl border-2 medical-transition text-left relative ${
                paymentMethod === method?.id
                  ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50 hover:bg-muted/50'
              }`}
            >
              {method?.popular && (
                <span className="absolute top-2 right-2 bg-success text-white text-xs px-2 py-1 rounded-full">
                  Popular
                </span>
              )}
              <div className="flex items-center space-x-3">
                <div className={`p-3 rounded-lg ${
                  paymentMethod === method?.id ? 'bg-primary text-white' : 'bg-muted text-text-secondary'
                }`}>
                  <Icon name={method?.icon} size={20} />
                </div>
                <div>
                  <h5 className="font-medium text-text-primary">{method?.name}</h5>
                  <p className="text-sm text-text-secondary">{method?.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Payment Form */}
      <div className="space-y-4">
        <h4 className="font-medium text-text-primary">Payment Details</h4>
        <div className="bg-surface border border-border rounded-xl p-4">
          {renderPaymentForm()}
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="bg-surface border border-border rounded-xl p-4">
        <h4 className="font-medium text-text-primary mb-3 flex items-center">
          <Icon name="Receipt" size={16} className="mr-2 text-primary" />
          Bill Summary
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-text-secondary">Consultation Fee:</span>
            <span className="text-text-primary">{formatCurrency(consultationFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">Platform Fee:</span>
            <span className="text-text-primary">{formatCurrency(platformFee)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-secondary">GST (18%):</span>
            <span className="text-text-primary">{formatCurrency(gstAmount)}</span>
          </div>
          {insuranceCoverage > 0 && (
            <div className="flex justify-between text-success">
              <span>Insurance Coverage (80%):</span>
              <span>-{formatCurrency(insuranceCoverage)}</span>
            </div>
          )}
          <div className="border-t border-border pt-2 mt-2">
            <div className="flex justify-between font-semibold text-lg text-text-primary">
              <span>Total Amount:</span>
              <span className="text-primary">{formatCurrency(totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Button */}
      <div className="flex justify-between pt-4 border-t border-border">
        <Button variant="outline" onClick={onBack} iconName="ArrowLeft" iconPosition="left">
          Back to Time Slots
        </Button>
        <Button 
          onClick={handlePayment} 
          loading={processing}
          iconName="CreditCard" 
          iconPosition="left"
          className="min-w-[180px] text-lg py-3"
        >
          {processing ? 'Processing...' : `Pay ${formatCurrency(totalAmount)}`}
        </Button>
      </div>
    </div>
  );
};

export default PaymentIntegration;