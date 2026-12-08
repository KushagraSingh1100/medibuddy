import React from "react";
import { Link, useParams } from "react-router-dom";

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
      <p>Generic Name: {medicine.openfda.generic_name}</p>
      <p>Manufacturer: {medicine.openfda.manufacturer_name}</p>
      <p>Route: {medicine.openfda.route}</p>
      <p>Active Ingredient: {medicine.active_ingredient}</p>
      <p>Purpose: {medicine.purpose}</p>
      <p>Uses: {medicine.indications_and_usage}</p>
      <p>Directions: {medicine.dosage_and_administration}</p>
      <p>Warnings: {medicine.warnings}</p>
    </div>
  );
};

export default InformationPage;
