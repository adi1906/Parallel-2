package com.utkarsh.core.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "customer_property")
public class CustomerProperty {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "property_id")
    private Integer propertyId;

    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @Column(name = "usable_land_acre", length = 45)
    private String usableLandAcre;

    @Column(name = "usable_land_gunthas", length = 45)
    private String usableLandGunthas;

    @Column(name = "total_land_acre", length = 45)
    private String totalLandAcre;

    @Column(name = "total_land_gunthas", length = 45)
    private String totalLandGunthas;

	public CustomerProperty() {
		super();
	}

	public CustomerProperty(Integer propertyId, Customer customer, String usableLandAcre, String usableLandGunthas,
			String totalLandAcre, String totalLandGunthas) {
		super();
		this.propertyId = propertyId;
		this.customer = customer;
		this.usableLandAcre = usableLandAcre;
		this.usableLandGunthas = usableLandGunthas;
		this.totalLandAcre = totalLandAcre;
		this.totalLandGunthas = totalLandGunthas;
	}

	public Integer getPropertyId() {
		return propertyId;
	}

	public void setPropertyId(Integer propertyId) {
		this.propertyId = propertyId;
	}

	public Customer getCustomer() {
		return customer;
	}

	public void setCustomer(Customer customer) {
		this.customer = customer;
	}

	public String getUsableLandAcre() {
		return usableLandAcre;
	}

	public void setUsableLandAcre(String usableLandAcre) {
		this.usableLandAcre = usableLandAcre;
	}

	public String getUsableLandGunthas() {
		return usableLandGunthas;
	}

	public void setUsableLandGunthas(String usableLandGunthas) {
		this.usableLandGunthas = usableLandGunthas;
	}

	public String getTotalLandAcre() {
		return totalLandAcre;
	}

	public void setTotalLandAcre(String totalLandAcre) {
		this.totalLandAcre = totalLandAcre;
	}

	public String getTotalLandGunthas() {
		return totalLandGunthas;
	}

	public void setTotalLandGunthas(String totalLandGunthas) {
		this.totalLandGunthas = totalLandGunthas;
	}  
}
