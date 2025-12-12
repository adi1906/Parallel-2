package com.utkarsh.core.dto;

public class CustomerPropertyDTO {

	 private String usableLandAcre;
	    private String usableLandGunthas;
	    private String totalLandAcre;
	    private String totalLandGunthas;
		public CustomerPropertyDTO() {
			super();
		}
		public CustomerPropertyDTO(String usableLandAcre, String usableLandGunthas, String totalLandAcre,
				String totalLandGunthas) {
			super();
			this.usableLandAcre = usableLandAcre;
			this.usableLandGunthas = usableLandGunthas;
			this.totalLandAcre = totalLandAcre;
			this.totalLandGunthas = totalLandGunthas;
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
