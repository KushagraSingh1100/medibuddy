import React from "react";
import { Link, useParams } from "react-router-dom";
import "./InformationPage.css";

const InformationPage = ({ data }) => {
  const { application_number } = useParams();

  const medicine = data.find((m) =>
    m.openfda?.application_number?.includes(application_number),
  );

  if (!medicine) {
    return (
      <div className="info-page">
        <Link to="/">Go Back</Link>
        <p>No data found</p>
      </div>
    );
  }

  return (
    <div className="info-page">
      <Link to="/">Go Back</Link>
      <h1>Brand Name: {medicine.openfda.brand_name}</h1>
      <p><span>Generic Name:</span> {medicine.openfda.generic_name}</p>
      <p><span>Manufacturer:</span> {medicine.openfda.manufacturer_name}</p>
      <p><span>Route:</span> {medicine.openfda.route}</p>
      <p><span>Active Ingredient</span>: {medicine.active_ingredient}</p>
      <p><span>Purpose:</span> {medicine.purpose}</p>
      <p><span>Uses:</span> {medicine.indications_and_usage}</p>
      <p><span>Directions:</span> {medicine.dosage_and_administration}</p>
      <p><span>Warnings:</span> {medicine.warnings}</p>
    </div>
  );
};

export default InformationPage;
